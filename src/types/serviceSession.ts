/**
 * Service Session Type Definitions
 * Sessions represent specific service events (Sunday, Midweek, Special)
 */

import { Timestamp } from 'firebase/firestore';

export type ServiceSessionType = 'sunday' | 'midweek' | 'special';
export type ServiceSessionStatus = 'upcoming' | 'in_progress' | 'completed' | 'cancelled';

export interface ServiceSession {
  id: string;
  name: string; // "Sunday Service - April 21, 2026"
  type: ServiceSessionType;
  date: Timestamp;
  startTime: Timestamp;
  endTime?: Timestamp;
  status: ServiceSessionStatus;
  createdBy: string; // User ID who created the session
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface CreateServiceSessionInput {
  name: string;
  type: ServiceSessionType;
  date: Date;
  startTime: Date;
  endTime?: Date;
  autoGenerateTasks?: boolean; // Whether to auto-create tasks from templates
}

export interface UpdateServiceSessionInput {
  name?: string;
  type?: ServiceSessionType;
  date?: Date;
  startTime?: Date;
  endTime?: Date;
  status?: ServiceSessionStatus;
}
