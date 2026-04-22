/**
 * Task Template Type Definitions
 * Templates define recurring tasks that can be instantiated for service sessions
 */

import { Timestamp } from 'firebase/firestore';

export interface TaskTemplate {
  id: string;
  name: string; // "Clean chairs", "Turn on ACs to 16/17 degrees"
  description?: string;
  areaId: string; // Reference to area
  estimatedMinutes?: number; // Estimated time to complete
  order: number; // For display ordering
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface CreateTaskTemplateInput {
  name: string;
  description?: string;
  areaId: string;
  estimatedMinutes?: number;
  order: number;
}

export interface UpdateTaskTemplateInput {
  name?: string;
  description?: string;
  areaId?: string;
  estimatedMinutes?: number;
  order?: number;
  isActive?: boolean;
}
