import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import logger from './LoggerService';
import type { EthicalCardProfile } from '../data/ethicalCardData';
import { MY_ETHICAL_CARD, SAVED_ETHICAL_CONTACTS } from '../data/ethicalCardData';

const log = logger.withTag('EthicalCardService');

const USERNAME_REGEX = /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/;

function snapshotExists(snap: unknown): boolean {
  const candidate = snap as { exists?: boolean | (() => boolean) } | null | undefined;
  if (!candidate) return false;
  return typeof candidate.exists === 'function' ? candidate.exists() : Boolean(candidate.exists);
}

function getServerTimestamp(): unknown {
  const staticFv = (firestore as unknown as { FieldValue?: { serverTimestamp?: () => unknown } })
    .FieldValue;
  if (typeof staticFv?.serverTimestamp === 'function') {
    return staticFv.serverTimestamp();
  }
  const instanceFv = (
    firestore() as unknown as { FieldValue?: { serverTimestamp?: () => unknown } }
  ).FieldValue;
  if (typeof instanceFv?.serverTimestamp === 'function') {
    return instanceFv.serverTimestamp();
  }
  return new Date().toISOString();
}

export function normalizeEthicalUsername(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^@+/, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

export function isValidEthicalUsername(username: string): boolean {
  return USERNAME_REGEX.test(username);
}

class EthicalCardService {
  private static instance: EthicalCardService;

  private constructor() {}

  public static getInstance(): EthicalCardService {
    if (!EthicalCardService.instance) {
      EthicalCardService.instance = new EthicalCardService();
    }
    return EthicalCardService.instance;
  }

  /**
   * Loads the signed-in user's published Ethical Card from Firestore (`ethicalCards`),
   * returning null when offline, unauthenticated, or not yet published.
   */
  public async fetchMyCard(): Promise<EthicalCardProfile | null> {
    const user = auth().currentUser;
    if (!user) return null;

    try {
      const snap = await firestore()
        .collection('ethicalCards')
        .where('uid', '==', user.uid)
        .limit(1)
        .get();

      if (!snap.docs || snap.docs.length === 0) {
        return null;
      }

      const doc = snap.docs[0];
      const data = doc.data() as Partial<EthicalCardProfile> | undefined;
      if (!data) return null;

      return {
        ...MY_ETHICAL_CARD,
        ...data,
        id: data.id || `card-${doc.id}`,
        username: data.username || doc.id,
      };
    } catch (error) {
      log.debug('Could not fetch Ethical Card from Firestore (using local profile)', error);
      return null;
    }
  }

  /**
   * Publishes or updates the user's Ethical Card at `ethicalCards/{username}` so
   * `https://kindred.earth/u/{username}` renders live for anyone scanning the QR code.
   */
  public async saveCard(
    profile: EthicalCardProfile,
  ): Promise<{ ok: boolean; username: string; mode: 'cloud' | 'local'; error?: string }> {
    const slug = normalizeEthicalUsername(profile.username);
    if (!isValidEthicalUsername(slug)) {
      return {
        ok: false,
        username: slug,
        mode: 'local',
        error: 'Username must be 3–40 characters using lowercase letters, numbers, or hyphens.',
      };
    }

    const user = auth().currentUser;
    if (!user) {
      return { ok: true, username: slug, mode: 'local' };
    }

    try {
      const cardRef = firestore().collection('ethicalCards').doc(slug);
      const existing = await cardRef.get();
      const exists = snapshotExists(existing);
      const existingData = exists ? (existing.data() as { uid?: string } | undefined) : undefined;

      if (exists && existingData?.uid && existingData.uid !== user.uid) {
        return {
          ok: false,
          username: slug,
          mode: 'cloud',
          error: `Handle @${slug} is already claimed by another member.`,
        };
      }

      await cardRef.set(
        {
          id: `card-${slug}`,
          uid: user.uid,
          username: slug,
          name: profile.name.trim().slice(0, 120),
          pronouns: profile.pronouns.trim().slice(0, 40),
          title: profile.title.trim().slice(0, 120),
          organization: profile.organization.trim().slice(0, 120),
          bio: profile.bio.trim().slice(0, 600),
          avatarEmoji: profile.avatarEmoji || '🌱',
          location: profile.location.trim().slice(0, 120),
          email: profile.email.trim().slice(0, 150),
          phone: profile.phone.trim().slice(0, 40),
          website: (profile.website || `https://kindred.earth/u/${slug}`).trim().slice(0, 300),
          theme: profile.theme,
          impact: profile.impact,
          endorsedSanctuary: profile.endorsedSanctuary,
          links: profile.links.slice(0, 20),
          tags: profile.tags.slice(0, 20),
          updatedAt: getServerTimestamp(),
        },
        { merge: true },
      );

      return { ok: true, username: slug, mode: 'cloud' };
    } catch (error: any) {
      log.warn('Cloud save failed for Ethical Card, keeping local edits', error);
      return {
        ok: true,
        username: slug,
        mode: 'local',
        error: error?.message,
      };
    }
  }

  /**
   * Looks up a member's public Ethical Card from Firestore (`ethicalCards/{slug}`)
   * first, then falls back to local curated contacts.
   */
  public async lookupCard(queryOrUrl: string): Promise<EthicalCardProfile | null> {
    const cleaned = queryOrUrl
      .trim()
      .replace(/^https?:\/\/[^/]+\/u\//i, '')
      .replace(/^kindred:\/\/card\/?/i, '');
    const slug = normalizeEthicalUsername(cleaned);

    if (slug && isValidEthicalUsername(slug)) {
      try {
        const doc = await firestore().collection('ethicalCards').doc(slug).get();
        if (snapshotExists(doc)) {
          const data = doc.data() as Partial<EthicalCardProfile> | undefined;
          if (data && data.name) {
            return {
              ...MY_ETHICAL_CARD,
              ...data,
              id: data.id || `card-${doc.id}`,
              username: data.username || doc.id,
            };
          }
        }
      } catch (error) {
        log.debug('Cloud lookup failed, falling back to local directory', error);
      }
    }

    const qLower = cleaned.toLowerCase();
    return (
      SAVED_ETHICAL_CONTACTS.find(
        c => c.username.toLowerCase() === qLower || c.name.toLowerCase().includes(qLower),
      ) || null
    );
  }

  /**
   * Loads the signed-in user's Ethical Rolodex from `users/{uid}/rolodex`.
   */
  public async fetchRolodex(): Promise<EthicalCardProfile[]> {
    const user = auth().currentUser;
    if (!user) return [];

    try {
      const snap = await firestore()
        .collection('users')
        .doc(user.uid)
        .collection('rolodex')
        .limit(100)
        .get();

      if (!snap.docs || snap.docs.length === 0) return [];
      return snap.docs.map(d => ({
        ...MY_ETHICAL_CARD,
        ...(d.data() as Partial<EthicalCardProfile>),
        id: d.id,
      }));
    } catch (error) {
      log.debug('Could not fetch Rolodex from Firestore', error);
      return [];
    }
  }

  /**
   * Saves a scanned or matched Ethical Card connection into `users/{uid}/rolodex/{contactId}`.
   */
  public async saveContactToRolodex(contact: EthicalCardProfile): Promise<void> {
    const user = auth().currentUser;
    if (!user) return;

    try {
      await firestore()
        .collection('users')
        .doc(user.uid)
        .collection('rolodex')
        .doc(contact.id)
        .set(
          {
            ...contact,
            links: contact.links.slice(0, 20),
            tags: contact.tags.slice(0, 20),
            savedAt: getServerTimestamp(),
          },
          { merge: true },
        );
    } catch (error) {
      log.debug('Could not persist Rolodex contact to Firestore', error);
    }
  }
}

export const ethicalCardService = EthicalCardService.getInstance();
