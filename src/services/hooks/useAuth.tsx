/**
 * Authentication Hook & Context
 * Following 2026 best practices: Context API for global auth state
 */

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { User as FirebaseUser } from 'firebase/auth';
import { db } from '../firebase/config';
import { signIn as firebaseSignIn, signOut as firebaseSignOut, subscribeToAuthChanges } from '../firebase/auth';
import { User, AuthContextType } from '@/types';

// Create Auth Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Auth Provider Component
 * Wraps the app and provides authentication state globally
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Subscribe to Firebase Auth state changes
    const unsubscribeAuth = subscribeToAuthChanges(async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);

        // Subscribe to Firestore user document for real-time updates
        const unsubscribeUser = onSnapshot(
          doc(db, 'users', firebaseUser.uid),
          (docSnap) => {
            if (docSnap.exists()) {
              setUserData(docSnap.data() as User);
            } else {
              setUserData(null);
            }
            setLoading(false);
          },
          (error) => {
            console.error('Error fetching user data:', error);
            setUserData(null);
            setLoading(false);
          }
        );

        // Cleanup Firestore listener when user changes
        return () => unsubscribeUser();
      } else {
        setUser(null);
        setUserData(null);
        setLoading(false);
      }
    });

    // Cleanup Auth listener on unmount
    return () => unsubscribeAuth();
  }, []);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      await firebaseSignIn(email, password);
      // Auth state listener will update user/userData automatically
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut();
      // Auth state listener will clear user/userData automatically
    } catch (error) {
      throw error;
    }
  };

  // Computed role checks
  const isAdmin = userData?.role === 'admin';
  const isCoordinator = userData?.role === 'coordinator';
  const isMember = userData?.role === 'member';

  const value: AuthContextType = {
    user,
    userData,
    loading,
    signIn,
    signOut,
    isAdmin,
    isCoordinator,
    isMember,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook to use authentication context
 * @returns Authentication context
 * @throws Error if used outside AuthProvider
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
