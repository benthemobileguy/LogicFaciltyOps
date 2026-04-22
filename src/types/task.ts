/**
 * Task Type Definitions
 * Tasks are instances created from templates for specific sessions
 */

import { Timestamp } from 'firebase/firestore';

export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'issue';

export interface Task {
  id: string;
  sessionId: string; // Reference to service session
  templateId: string; // Reference to task template
  name: string; // Copied from template
  description?: string;
  areaId: string; // Reference to area
  assignedTo: string[]; // Array of user IDs
  status: TaskStatus;
  completedBy?: string; // User ID who marked it complete
  completedAt?: Timestamp;
  issueNote?: string; // Note if status is 'issue'
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface CreateTaskInput {
  sessionId: string;
  templateId: string;
  name: string;
  description?: string;
  areaId: string;
  assignedTo: string[];
}

export interface UpdateTaskInput {
  assignedTo?: string[];
  status?: TaskStatus;
  completedBy?: string;
  issueNote?: string;
}

export interface TaskWithDetails extends Task {
  areaName: string;
  regionName: string;
  assignedUsers: {
    id: string;
    displayName: string;
  }[];
}
