/**
 * Area Type Definitions
 * Areas belong to regions and have assigned coordinators
 */

import { Timestamp } from 'firebase/firestore';

export interface Area {
  id: string;
  name: string; // "Auditorium Setup", "Sound System"
  regionId: string; // Reference to parent region
  coordinatorIds: string[]; // Users who coordinate this area
  order: number; // For display ordering
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface CreateAreaInput {
  name: string;
  regionId: string;
  coordinatorIds: string[];
  order: number;
}

export interface UpdateAreaInput {
  name?: string;
  regionId?: string;
  coordinatorIds?: string[];
  order?: number;
  isActive?: boolean;
}
