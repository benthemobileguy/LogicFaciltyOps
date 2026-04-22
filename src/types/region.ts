/**
 * Region Type Definitions
 * Regions are top-level organizational units (e.g., "Sound/Lighting/Recording")
 */

import { Timestamp } from 'firebase/firestore';

export interface Region {
  id: string;
  name: string; // "Sound/Lighting/Recording", "Coordination of Auditorium"
  description?: string;
  order: number; // For display ordering
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface CreateRegionInput {
  name: string;
  description?: string;
  order: number;
}

export interface UpdateRegionInput {
  name?: string;
  description?: string;
  order?: number;
  isActive?: boolean;
}
