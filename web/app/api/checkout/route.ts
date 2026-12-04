import { NextRequest, NextResponse } from 'next/server';

interface CheckoutBody {
  billId?: string;
  title?: string;
  sanctuaryName?: string;
  amountUsdCents?: number;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CheckoutBody;
    const billId = (body.billId || 'shelter-general').slice(0, 80);
    const title = (body.title || 'Animal Rescue Sponsorship').slice(0, 120);
    const sanctuaryName = (body.sanctuaryName || 'Partner Sanctuary').slice(0, 120);
    const rawCents = Number(body.amountUsdCents ?? 500);
    const amountUsdCents = Math.min(500000, Math.max(100, Math.round(rawCents)));

    const stripeKey = process.env.STRIPE_SECRET_KEY?.trim();
    if (!stripeKey || stripeKey.includes('your_stripe_secret')) {
      return NextResponse.json({
        mode: 'demo',
        message:
          'Stripe test/live key is not configured yet on the web server (STRIPE_SECRET_KEY). Configure it in Vercel Environment Variables to accept live cards & Apple Pay.',
      });
    }

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
      req.nextUrl.origin ||
      'https://kindred.earth';

    const params = new URLSearchParams();
    params.append('mode', 'payment');
    params.append('success_url', `${origin}/rescues?status=success&animal=${encodeURIComponent(title)}`);
    params.append('cancel_url', `${origin}/rescues?status=cancelled`);
    params.append('line_items[0][price_data][currency]', 'usd');
    params.append('line_items[0][price_data][unit_amount]', String(amountUsdCents));
    params.append('line_items[0][price_data][product_data][name]', title);
    params.append(
      'line_items[0][price_data][product_data][description]',
      `Direct Sanctuary Support · ${sanctuaryName}`,
    );
    params.append('line_items[0][quantity]', '1');
    params.append('metadata[billId]', billId);
    params.append('metadata[sanctuaryName]', sanctuaryName);
    params.append('metadata[source]', 'kindred_web');

    const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${stripeKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    const stripeJson = (await stripeRes.json()) as {
      id?: string;
      url?: string;
      error?: { message?: string };
    };

    if (!stripeRes.ok || !stripeJson.url) {
      return NextResponse.json(
        { error: stripeJson.error?.message || 'Unable to start Stripe Checkout session.' },
        { status: 502 },
      );
    }

    return NextResponse.json({
      mode: 'live',
      sessionId: stripeJson.id,
      checkoutUrl: stripeJson.url,
    });
  } catch {
    return NextResponse.json({ error: 'Invalid checkout request.' }, { status: 400 });
  }
}
