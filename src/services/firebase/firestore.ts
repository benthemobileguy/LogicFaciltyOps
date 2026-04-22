/**
 * Firestore Helper Utilities
 * Typed collection references and common query builders
 */

import {
  collection,
  doc,
  CollectionReference,
  DocumentReference,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from './config';
import type {
  User,
  Region,
  Area,
  TaskTemplate,
  ServiceSession,
  Task,
  ActivityLog,
} from '@/types';

// ===== Typed Collection References =====

export const collections = {
  users: collection(db, 'users') as CollectionReference<User>,
  regions: collection(db, 'regions') as CollectionReference<Region>,
  areas: collection(db, 'areas') as CollectionReference<Area>,
  taskTemplates: collection(db, 'taskTemplates') as CollectionReference<TaskTemplate>,
  serviceSessions: collection(db, 'serviceSessions') as CollectionReference<ServiceSession>,
  tasks: collection(db, 'tasks') as CollectionReference<Task>,
  activityLog: collection(db, 'activityLog') as CollectionReference<ActivityLog>,
};

// ===== Typed Document References =====

export const getDocRef = {
  user: (id: string) => doc(db, 'users', id) as DocumentReference<User>,
  region: (id: string) => doc(db, 'regions', id) as DocumentReference<Region>,
  area: (id: string) => doc(db, 'areas', id) as DocumentReference<Area>,
  taskTemplate: (id: string) => doc(db, 'taskTemplates', id) as DocumentReference<TaskTemplate>,
  serviceSession: (id: string) =>
    doc(db, 'serviceSessions', id) as DocumentReference<ServiceSession>,
  task: (id: string) => doc(db, 'tasks', id) as DocumentReference<Task>,
  activityLog: (id: string) => doc(db, 'activityLog', id) as DocumentReference<ActivityLog>,
};

// ===== Helper Functions =====

/**
 * Get server timestamp
 * Use this for createdAt and updatedAt fields
 */
export const getServerTimestamp = () => serverTimestamp() as Timestamp;

/**
 * Convert JavaScript Date to Firestore Timestamp
 */
export const dateToTimestamp = (date: Date): Timestamp => {
  return Timestamp.fromDate(date);
};

/**
 * Convert Firestore Timestamp to JavaScript Date
 */
export const timestampToDate = (timestamp: Timestamp): Date => {
  return timestamp.toDate();
};

/**
 * Format timestamp to readable string
 */
export const formatTimestamp = (timestamp: Timestamp, format: 'date' | 'time' | 'datetime' = 'datetime'): string => {
  const date = timestampToDate(timestamp);

  switch (format) {
    case 'date':
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    case 'time':
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
    case 'datetime':
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
  }
};

/**
 * Generate a unique ID for documents
 * Use when you need to pre-generate an ID before creating the document
 */
export const generateId = () => {
  return doc(collection(db, '_temp')).id;
};
