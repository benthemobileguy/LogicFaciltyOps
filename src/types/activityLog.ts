/**
 * Activity Log Type Definitions
 * Audit trail for all important actions in the system
 */

import { Timestamp } from 'firebase/firestore';

export type ActivityAction =
  | 'task_assigned'
  | 'task_completed'
  | 'task_issue_reported'
  | 'task_status_changed'
  | 'session_created'
  | 'session_updated'
  | 'user_added'
  | 'user_updated'
  | 'region_created'
  | 'area_created'
  | 'template_created';

export interface ActivityLog {
  id: string;
  sessionId?: string; // Optional: related session
  taskId?: string; // Optional: related task
  userId: string; // User who performed the action
  action: ActivityAction;
  details: Record<string, any>; // Flexible object for action-specific data
  timestamp: Timestamp;
}

export interface CreateActivityLogInput {
  sessionId?: string;
  taskId?: string;
  userId: string;
  action: ActivityAction;
  details: Record<string, any>;
}
