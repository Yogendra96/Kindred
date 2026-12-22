import AsyncStorage from '@react-native-async-storage/async-storage';
import { MMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware';

const MIGRATION_FLAG_PREFIX = '__mmkv_migrated__:';

interface KeyValueBackend {
  getString: (key: string) => string | undefined;
  set: (key: string, value: string) => void;
  delete: (key: string) => void;
  clearAll: () => void;
}

const createMemoryFallback = (): KeyValueBackend => {
  const store = new Map<string, string>();
  return {
    getString: key => store.get(key),
    set: (key, value) => {
      store.set(key, value);
    },
    delete: key => {
      store.delete(key);
    },
    clearAll: () => {
      store.clear();
    },
  };
};

const createMmkvBackend = (id: string): KeyValueBackend => {
  try {
    return new MMKV({ id });
  } catch {
    // Graceful fallback if JSI is unavailable (e.g., remote browser debugging).
    return createMemoryFallback();
  }
};

/**
 * Creates a synchronous-first Zustand StateStorage backed by MMKV with a one-time
 * migration path from legacy AsyncStorage entries so existing user state carries over.
 */
export function createKindredMmkvStorage(id = 'kindred-app-storage'): StateStorage {
  const backend = createMmkvBackend(id);

  return {
    getItem: (name: string): string | Promise<string | null> | null => {
      const cached = backend.getString(name);
      if (cached !== undefined) {
        return cached;
      }

      const migrationKey = `${MIGRATION_FLAG_PREFIX}${name}`;
      if (backend.getString(migrationKey) === '1') {
        return null;
      }

      return AsyncStorage.getItem(name)
        .then(legacy => {
          backend.set(migrationKey, '1');
          if (legacy !== null) {
            backend.set(name, legacy);
            return legacy;
          }
          return null;
        })
        .catch(() => null);
    },
    setItem: (name: string, value: string): void => {
      backend.set(`${MIGRATION_FLAG_PREFIX}${name}`, '1');
      backend.set(name, value);
    },
    removeItem: (name: string): void => {
      backend.delete(name);
    },
  };
}

export const kindredMmkvStorage = createKindredMmkvStorage();
