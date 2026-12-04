import {
  ethicalCardService,
  normalizeEthicalUsername,
  isValidEthicalUsername,
} from '../EthicalCardService';
import { MY_ETHICAL_CARD } from '../../data/ethicalCardData';

describe('EthicalCardService', () => {
  it('normalizes and validates public card handles', () => {
    expect(normalizeEthicalUsername(' @Alex_Rivers! ')).toBe('alex-rivers');
    expect(isValidEthicalUsername('alex-rivers')).toBe(true);
    expect(isValidEthicalUsername('a')).toBe(false);
    expect(isValidEthicalUsername('bad handle')).toBe(false);
  });

  it('rejects invalid usernames cleanly on saveCard', async () => {
    const res = await ethicalCardService.saveCard({
      ...MY_ETHICAL_CARD,
      username: 'x',
    });
    expect(res.ok).toBe(false);
    expect(res.error).toMatch(/3–40 characters/);
  });

  it('saves valid Ethical Card to Firestore when user is authenticated', async () => {
    const firestore = require('@react-native-firebase/firestore').default;
    const mockSet = jest.fn().mockResolvedValue(undefined);
    const mockGet = jest.fn().mockResolvedValue({ exists: false, data: () => ({}) });
    firestore.mockReturnValueOnce({
      collection: jest.fn(() => ({
        doc: jest.fn(() => ({
          get: mockGet,
          set: mockSet,
        })),
      })),
      FieldValue: { serverTimestamp: jest.fn(() => 'MOCK_TS') },
    });

    const res = await ethicalCardService.saveCard({
      ...MY_ETHICAL_CARD,
      username: 'Yogendra_96',
    });
    expect(res.ok).toBe(true);
    expect(res.username).toBe('yogendra-96');
    expect(res.mode).toBe('cloud');
    expect(mockSet).toHaveBeenCalledTimes(1);
  });

  it('falls back to curated local contact on lookupCard when Firestore doc is absent', async () => {
    const match = await ethicalCardService.lookupCard('https://kindred.earth/u/elena-rostova');
    expect(match).not.toBeNull();
    expect(match?.name).toBe('Dr. Elena Rostova');
  });
});
