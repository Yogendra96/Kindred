import type { FirebaseAuthTypes } from '@react-native-firebase/auth';
import auth from '@react-native-firebase/auth';

/**
 * Safely returns the current Firebase user, returning `null` when Firebase
 * has not been initialized (e.g., local dev builds with placeholder configs).
 */
export function getSafeCurrentUser(): FirebaseAuthTypes.User | null {
  try {
    return auth().currentUser;
  } catch {
    return null;
  }
}

/**
 * Safely signs out from Firebase Auth without throwing if the default app is uninitialized.
 */
export async function safeSignOut(): Promise<void> {
  try {
    await auth().signOut();
  } catch {
    // Firebase not initialized in local dev without credentials
  }
}
