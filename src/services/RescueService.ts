import firestore from '@react-native-firebase/firestore';
import functions from '@react-native-firebase/functions';
import logger from './LoggerService';
import type { AnimalRescueBill } from '../data/rescueBillsData';
import { RESCUE_BILLS_DATA } from '../data/rescueBillsData';

const log = logger.withTag('RescueService');

export interface RescueCheckoutResponse {
  mode: 'live' | 'demo';
  sessionId?: string;
  checkoutUrl?: string | null;
  message?: string;
}

class RescueService {
  private static instance: RescueService;

  private constructor() {}

  public static getInstance(): RescueService {
    if (!RescueService.instance) {
      RescueService.instance = new RescueService();
    }
    return RescueService.instance;
  }

  /**
   * Loads urgent animal rescue bills from Firestore (`rescueBills`),
   * merging/falling back gracefully to curated starter cases if empty or offline.
   */
  public async fetchRescueBills(): Promise<AnimalRescueBill[]> {
    try {
      const snap = await firestore().collection('rescueBills').limit(30).get();
      if (!snap.docs || snap.docs.length === 0) {
        return RESCUE_BILLS_DATA;
      }

      const bills = snap.docs
        .map(doc => {
          const data = doc.data() as Partial<AnimalRescueBill> | undefined;
          if (!data || !data.animalName || !data.billTitle) return null;
          return {
            id: doc.id,
            animalName: data.animalName,
            species: data.species || 'Cow',
            speciesEmoji: data.speciesEmoji || '🐾',
            sanctuaryName: data.sanctuaryName || 'Partner Sanctuary',
            sanctuaryLocation: data.sanctuaryLocation || 'Global',
            sanctuaryFlag: data.sanctuaryFlag || '🌱',
            billTitle: data.billTitle,
            billCategory: data.billCategory || 'Medical',
            totalBillAmount: Number(data.totalBillAmount ?? 5),
            story: data.story || 'Direct veterinary & nutrition care.',
            urgentLevel: data.urgentLevel || 'High',
            daysLeft: Number(data.daysLeft ?? 3),
            items: Array.isArray(data.items) ? data.items : [],
            fundedPercent: Number(data.fundedPercent ?? 0),
            guardianPerk: data.guardianPerk || 'Verified Sanctuary Impact Update',
          } as AnimalRescueBill;
        })
        .filter((b): b is AnimalRescueBill => b !== null);

      return bills.length > 0 ? bills : RESCUE_BILLS_DATA;
    } catch (error) {
      log.debug('Using starter rescue bills catalog (Firestore unavailable)', error);
      return RESCUE_BILLS_DATA;
    }
  }

  /**
   * Requests a real Stripe Checkout Session from Cloud Functions for sponsoring an animal bill.
   * When STRIPE_SECRET_KEY is unset on the backend or in local demo mode, returns `{ mode: 'demo' }`
   * so the caller can indicate simulated pledge mode transparently.
   */
  public async createBillCheckoutSession(
    bill: AnimalRescueBill,
    tier: 'standard' | 'super',
  ): Promise<RescueCheckoutResponse> {
    const amountDollars = tier === 'super' ? bill.totalBillAmount * 2 : bill.totalBillAmount;
    const amountUsdCents = Math.max(100, Math.round(amountDollars * 100));

    try {
      const callable = functions().httpsCallable('createRescueCheckoutSession');
      const result = await callable({
        billId: bill.id,
        animalName: bill.animalName,
        billTitle: bill.billTitle,
        sanctuaryName: bill.sanctuaryName,
        tier,
        amountUsdCents,
        successUrl: `https://kindred.earth/rescues?status=success&animal=${encodeURIComponent(bill.animalName)}`,
        cancelUrl: `https://kindred.earth/rescues?status=cancelled`,
      });

      const payload = (result?.data || {}) as Partial<RescueCheckoutResponse>;
      if (payload.mode === 'live' && payload.checkoutUrl) {
        return {
          mode: 'live',
          sessionId: payload.sessionId,
          checkoutUrl: payload.checkoutUrl,
        };
      }

      return {
        mode: 'demo',
        sessionId: payload.sessionId,
        checkoutUrl: null,
        message: payload.message,
      };
    } catch (error) {
      log.debug('Checkout callable unavailable, falling back to local pledge flow', error);
      return { mode: 'demo', checkoutUrl: null };
    }
  }
}

export const rescueService = RescueService.getInstance();
