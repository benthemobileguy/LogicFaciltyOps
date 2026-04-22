/**
 * User Type Definitions
 */

import { Timestamp } from 'firebase/firestore';

export type UserRole = 'admin' | 'coordinator' | 'member';

export interface User {
  id: string;
  email: string;
  displayName: string;
  phoneNumber?: string;
  role: UserRole;
  assignedAreaIds: string[]; // For coordinators - which areas they manage
  fcmToken?: string; // For push notifications
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  emailVerified: boolean;
}

export interface AuthContextType {
  user: AuthUser | null;
  userData: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  isCoordinator: boolean;
  isMember: boolean;
}
