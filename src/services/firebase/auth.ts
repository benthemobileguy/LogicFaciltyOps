/**
 * Firebase Authentication Service
 * Following 2026 best practices from Expo documentation
 */

import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
  Auth,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './config';
import { User } from '@/types';

/**
 * Sign in with email and password
 * @param email User email
 * @param password User password
 * @returns Firebase user credential and user data from Firestore
 */
export const signIn = async (email: string, password: string) => {
  try {
    // Authenticate with Firebase Auth
    const userCredential = await signInWithEmailAndPassword(auth, email, password);

    // Fetch user profile from Firestore
    const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));

    if (!userDoc.exists()) {
      throw new Error('User profile not found. Please contact administrator.');
    }

    const userData = userDoc.data() as User;

    // Check if user account is active
    if (!userData.isActive) {
      await firebaseSignOut(auth);
      throw new Error('Your account has been deactivated. Please contact administrator.');
    }

    return {
      user: userCredential.user,
      userData,
    };
  } catch (error: any) {
    // Handle specific Firebase errors
    if (error.code === 'auth/invalid-credential') {
      throw new Error('Invalid email or password. Please try again.');
    }
    if (error.code === 'auth/user-not-found') {
      throw new Error('No account found with this email.');
    }
    if (error.code === 'auth/wrong-password') {
      throw new Error('Incorrect password. Please try again.');
    }
    if (error.code === 'auth/too-many-requests') {
      throw new Error('Too many failed attempts. Please try again later.');
    }

    // Re-throw original error if it's not a Firebase error
    throw error;
  }
};

/**
 * Sign out current user
 */
export const signOut = async () => {
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error('Error signing out:', error);
    throw new Error('Failed to sign out. Please try again.');
  }
};

/**
 * Subscribe to authentication state changes
 * Following 2026 best practice: use onAuthStateChanged
 * @param callback Function to call when auth state changes
 * @returns Unsubscribe function
 */
export const subscribeToAuthChanges = (
  callback: (user: FirebaseUser | null) => void
) => {
  return onAuthStateChanged(auth, callback);
};

/**
 * Get current authenticated user
 */
export const getCurrentUser = (): FirebaseUser | null => {
  return auth.currentUser;
};
