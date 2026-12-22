'use client';

import { useCallback, useEffect, useState } from 'react';

export function useSavedItems(storageKey: string) {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setIds(parsed.filter((v): v is string => typeof v === 'string'));
        }
      }
    } catch {
      // localStorage may be blocked or unavailable.
    } finally {
      setReady(true);
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key !== storageKey) return;
      try {
        const parsed = e.newValue ? JSON.parse(e.newValue) : [];
        if (Array.isArray(parsed)) {
          setIds(parsed.filter((v): v is string => typeof v === 'string'));
        }
      } catch {
        // Ignore malformed storage entries.
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [storageKey]);

  const toggle = useCallback(
    (id: string) => {
      setIds(prev => {
        const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // Ignore quota/privacy errors.
        }
        return next;
      });
    },
    [storageKey],
  );

  const isSaved = useCallback((id: string) => ids.includes(id), [ids]);

  return { ids, count: ids.length, isSaved, toggle, ready };
}
