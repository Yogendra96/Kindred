/**
 * firestorePublic.ts — Lightweight Firestore REST API Client for Next.js SSR
 *
 * Uses the public Firestore v1 REST API directly so Next.js 15 App Router pages
 * can fetch live `ethicalCards` and `rescueBills` without bundling firebase-admin
 * or requiring client SDK weights on public SEO routes.
 *
 * Automatically falls back cleanly when NEXT_PUBLIC_FIREBASE_PROJECT_ID is unset
 * or set to the local placeholder (`kindred-dummy-project`).
 */

export interface FirestoreDocument {
  name?: string;
  fields?: Record<string, FirestoreValue>;
}

type FirestoreValue =
  | { stringValue: string }
  | { integerValue: string | number }
  | { doubleValue: number }
  | { booleanValue: boolean }
  | { timestampValue: string }
  | { nullValue: null }
  | { mapValue: { fields?: Record<string, FirestoreValue> } }
  | { arrayValue: { values?: FirestoreValue[] } };

export function getPublicFirebaseProjectId(): string | null {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim();
  if (!projectId || projectId === 'kindred-dummy-project' || projectId === 'your_project_id') {
    return null;
  }
  return projectId;
}

export function decodeFirestoreValue(val: FirestoreValue | undefined): unknown {
  if (!val) return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('mapValue' in val) {
    return decodeFirestoreFields(val.mapValue.fields);
  }
  if ('arrayValue' in val) {
    return (val.arrayValue.values || []).map(v => decodeFirestoreValue(v));
  }
  return undefined;
}

export function decodeFirestoreFields(
  fields?: Record<string, FirestoreValue>,
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!fields) return out;
  for (const [k, v] of Object.entries(fields)) {
    out[k] = decodeFirestoreValue(v);
  }
  return out;
}

export async function fetchPublicFirestoreDoc<T>(
  collection: string,
  docId: string,
): Promise<T | null> {
  const projectId = getPublicFirebaseProjectId();
  if (!projectId) return null;

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim();
  const keyParam = apiKey && !apiKey.includes('your_') ? `?key=${encodeURIComponent(apiKey)}` : '';
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}${keyParam}`;

  try {
    const res = await fetch(url, { next: { revalidate: 30 } });
    if (!res.ok) return null;
    const json = (await res.json()) as FirestoreDocument;
    if (!json.fields) return null;
    const decoded = decodeFirestoreFields(json.fields);
    return { id: docId, ...decoded } as T;
  } catch {
    return null;
  }
}

export async function fetchPublicFirestoreCollection<T>(
  collection: string,
  pageSize = 25,
): Promise<T[]> {
  const projectId = getPublicFirebaseProjectId();
  if (!projectId) return [];

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim();
  const keyParam = apiKey && !apiKey.includes('your_') ? `&key=${encodeURIComponent(apiKey)}` : '';
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodeURIComponent(collection)}?pageSize=${pageSize}${keyParam}`;

  try {
    const res = await fetch(url, { next: { revalidate: 30 } });
    if (!res.ok) return [];
    const json = (await res.json()) as { documents?: FirestoreDocument[] };
    if (!Array.isArray(json.documents)) return [];
    return json.documents
      .map(doc => {
        const docId = doc.name?.split('/').pop() || '';
        return { id: docId, ...decodeFirestoreFields(doc.fields) } as T;
      });
  } catch {
    return [];
  }
}
