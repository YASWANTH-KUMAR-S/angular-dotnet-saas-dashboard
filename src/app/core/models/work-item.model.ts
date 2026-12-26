export type WorkItemStatus = 'Open' | 'InProgress' | 'Blocked' | 'Resolved';
export type WorkItemPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export interface WorkItem {
  id: string;
  tenantId: string;
  title: string;
  description: string;
  priority: WorkItemPriority;
  status: WorkItemStatus;
  assignee: string;
  dueDate: string;
  version: number;
  updatedAt: string;
}

export interface CreateWorkItemPayload {
  title: string;
  description: string;
  priority: WorkItemPriority;
  assignee: string;
  dueDate: string;
}

export interface DashboardMetrics {
  total: number;
  open: number;
  inProgress: number;
  blocked: number;
  resolved: number;
  criticalCount: number;
  completionRate: number;
}
