import * as functions from 'firebase-functions/v1';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import Stripe from 'stripe';
import { checkRateLimit } from './rateLimit';

function getStripeClient(): Stripe | null {
  const secret = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secret || secret.includes('your_stripe_secret')) {
    return null;
  }
  return new Stripe(secret);
}

/**
 * Callable endpoint used by mobile RescueSwipeScreen to initiate a Stripe Checkout
 * session for an itemized animal rescue bill.
 */
export const createRescueCheckoutSession = functions.https.onCall(async (data, context) => {
  if (!context.auth || !context.auth.uid) {
    throw new functions.https.HttpsError(
      'unauthenticated',
      'Please sign in to sponsor an animal rescue bill.',
    );
  }

  const uid = context.auth.uid;
  const allowed = await checkRateLimit(uid, 'rescue_checkout', {
    maxOps: 10,
    windowMs: 60_000,
  });
  if (!allowed) {
    throw new functions.https.HttpsError(
      'resource-exhausted',
      'Too many sponsorship attempts. Please wait a moment.',
    );
  }

  const {
    billId,
    animalName = 'Sanctuary Resident',
    billTitle = 'Animal Medical & Nutrition Bill',
    sanctuaryName = 'Partner Sanctuary',
    tier = 'standard',
    amountUsdCents = 500,
    successUrl = 'https://kindred.earth/rescues?status=success',
    cancelUrl = 'https://kindred.earth/rescues?status=cancelled',
  } = data || {};

  if (!billId || typeof billId !== 'string' || billId.length > 100) {
    throw new functions.https.HttpsError('invalid-argument', 'Valid billId is required.');
  }

  const db = getFirestore();
  const billRef = db.collection('rescueBills').doc(billId);
  const billDoc = await billRef.get();

  // Derive authoritative bill amount from Firestore when stored server-side
  let unitAmountCents = Math.min(500000, Math.max(100, Math.round(Number(amountUsdCents) || 500)));
  let resolvedAnimalName = String(animalName).slice(0, 80);
  let resolvedBillTitle = String(billTitle).slice(0, 120);
  let resolvedSanctuaryName = String(sanctuaryName).slice(0, 120);

  if (billDoc.exists) {
    const billData = billDoc.data()!;
    const baseDollars = Number(billData.totalBillAmount ?? 5);
    const mult = tier === 'super' ? 2 : 1;
    unitAmountCents = Math.max(100, Math.round(baseDollars * mult * 100));
    resolvedAnimalName = String(billData.animalName || resolvedAnimalName).slice(0, 80);
    resolvedBillTitle = String(billData.billTitle || resolvedBillTitle).slice(0, 120);
    resolvedSanctuaryName = String(billData.sanctuaryName || resolvedSanctuaryName).slice(0, 120);
  }

  const stripe = getStripeClient();
  if (!stripe) {
    const demoRef = db.collection('rescuePledges').doc();
    await demoRef.set({
      uid,
      billId,
      animalName: resolvedAnimalName,
      billTitle: resolvedBillTitle,
      sanctuaryName: resolvedSanctuaryName,
      tier: tier === 'super' ? 'super' : 'standard',
      amountUsdCents: unitAmountCents,
      status: 'DEMO_SIMULATED',
      createdAt: FieldValue.serverTimestamp(),
    });
    return {
      mode: 'demo',
      sessionId: demoRef.id,
      checkoutUrl: null,
      message: 'STRIPE_SECRET_KEY not configured on Cloud Functions; recorded demo pledge.',
    };
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [
      {
        price_data: {
          currency: 'usd',
          unit_amount: unitAmountCents,
          product_data: {
            name: `${resolvedAnimalName}: ${resolvedBillTitle}`,
            description: `Direct rescue sponsorship · ${resolvedSanctuaryName}`,
          },
        },
        quantity: 1,
      },
    ],
    metadata: {
      uid,
      billId,
      tier: tier === 'super' ? 'super' : 'standard',
      animalName: resolvedAnimalName,
      sanctuaryName: resolvedSanctuaryName,
    },
    success_url: String(successUrl),
    cancel_url: String(cancelUrl),
  });

  await db
    .collection('rescuePledges')
    .doc(session.id)
    .set({
      uid,
      billId,
      animalName: resolvedAnimalName,
      billTitle: resolvedBillTitle,
      sanctuaryName: resolvedSanctuaryName,
      tier: tier === 'super' ? 'super' : 'standard',
      amountUsdCents: unitAmountCents,
      status: 'PENDING',
      stripeSessionId: session.id,
      createdAt: FieldValue.serverTimestamp(),
    });

  return {
    mode: 'live',
    sessionId: session.id,
    checkoutUrl: session.url,
  };
});

/**
 * Stripe webhook endpoint that verifies `Stripe-Signature` and atomically settles
 * paid pledges + updates rescue bill funding progress in Firestore.
 */
export const stripeWebhook = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).send('Method Not Allowed');
    return;
  }

  const stripe = getStripeClient();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  const signature = req.headers['stripe-signature'];

  if (!stripe || !webhookSecret || typeof signature !== 'string') {
    res.status(400).send('Stripe webhook secret or signature missing.');
    return;
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(req.rawBody, signature, webhookSecret);
  } catch (err: any) {
    res.status(400).send(`Webhook signature verification failed: ${err?.message || 'invalid'}`);
    return;
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const sessionId = session.id;
    const metadata = session.metadata || {};
    const billId = metadata.billId;
    const paidCents = session.amount_total ?? 0;

    const db = getFirestore();
    const pledgeRef = db.collection('rescuePledges').doc(sessionId);

    await db.runTransaction(async tx => {
      const existingPledge = await tx.get(pledgeRef);
      if (existingPledge.exists && existingPledge.data()?.status === 'PAID') {
        return; // Idempotent guard
      }

      if (billId) {
        const billRef = db.collection('rescueBills').doc(billId);
        const billSnap = await tx.get(billRef);
        if (billSnap.exists) {
          const billData = billSnap.data()!;
          const targetCents = Math.max(
            100,
            Math.round(Number(billData.totalBillAmount ?? 5) * 100),
          );
          const prevFundedCents = Number(billData.fundedAmountCents ?? 0);
          const nextFundedCents = prevFundedCents + paidCents;
          const nextPercent = Math.min(100, Math.round((nextFundedCents / targetCents) * 100));

          tx.set(
            billRef,
            {
              fundedAmountCents: nextFundedCents,
              fundedPercent: nextPercent,
              sponsorsCount: FieldValue.increment(1),
              updatedAt: FieldValue.serverTimestamp(),
            },
            { merge: true },
          );
        }
      }

      tx.set(
        pledgeRef,
        {
          uid: metadata.uid || 'web_guest',
          billId: billId || 'general',
          animalName: metadata.animalName || 'Sanctuary Resident',
          sanctuaryName: metadata.sanctuaryName || 'Partner Sanctuary',
          amountUsdCents: paidCents,
          status: 'PAID',
          stripeSessionId: sessionId,
          paidAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );
    });
  }

  res.status(200).json({ received: true });
});
