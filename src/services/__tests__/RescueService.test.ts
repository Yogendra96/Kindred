import { rescueService } from '../RescueService';
import { RESCUE_BILLS_DATA } from '../../data/rescueBillsData';

describe('RescueService', () => {
  it('returns starter rescue bills catalog when Firestore collection is empty', async () => {
    const bills = await rescueService.fetchRescueBills();
    expect(bills.length).toBe(RESCUE_BILLS_DATA.length);
    expect(bills[0].animalName).toBe('Barnaby');
  });

  it('invokes createRescueCheckoutSession and falls back gracefully in demo mode', async () => {
    const result = await rescueService.createBillCheckoutSession(RESCUE_BILLS_DATA[0], 'standard');
    expect(result.mode).toBe('demo');
    expect(result.checkoutUrl).toBeNull();
  });
});
