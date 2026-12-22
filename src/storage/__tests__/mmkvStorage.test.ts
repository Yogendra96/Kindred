import AsyncStorage from '@react-native-async-storage/async-storage';
import { createKindredMmkvStorage } from '../mmkvStorage';

describe('kindredMmkvStorage adapter', () => {
  it('stores, retrieves synchronously, and deletes values via MMKV', () => {
    const storage = createKindredMmkvStorage('test-sync-mmkv');
    storage.setItem('theme_pref', '{"theme":"dark"}');

    const immediate = storage.getItem('theme_pref');
    expect(immediate).toBe('{"theme":"dark"}');

    storage.removeItem('theme_pref');
    expect(storage.getItem('theme_pref')).toBeNull();
  });

  it('migrates legacy AsyncStorage data once into MMKV', async () => {
    await AsyncStorage.setItem('legacy_prefs', '{"units":"imperial"}');
    const storage = createKindredMmkvStorage('test-migration-mmkv');

    const migrated = await storage.getItem('legacy_prefs');
    expect(migrated).toBe('{"units":"imperial"}');

    // Subsequent reads return synchronously from MMKV even if AsyncStorage changes.
    await AsyncStorage.removeItem('legacy_prefs');
    expect(storage.getItem('legacy_prefs')).toBe('{"units":"imperial"}');
  });
});
