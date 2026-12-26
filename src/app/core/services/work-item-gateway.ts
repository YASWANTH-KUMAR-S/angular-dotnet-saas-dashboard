import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateWorkItemPayload, WorkItem, WorkItemStatus } from '../models/work-item.model';

/**
 * Dependency Inversion contract (SOLID 'D'):
 * UI components depend on WorkItemGateway rather than a specific HTTP or local backend.
 */
export interface WorkItemGateway {
  readonly mode: 'demo' | 'live-api';
  list(tenantId: string): Observable<WorkItem[]>;
  create(tenantId: string, payload: CreateWorkItemPayload): Observable<WorkItem>;
  update(id: string, payload: CreateWorkItemPayload): Observable<WorkItem>;
  transitionStatus(id: string, status: WorkItemStatus): Observable<WorkItem>;
  remove(id: string): Observable<void>;
}

export const WORK_ITEM_GATEWAY = new InjectionToken<WorkItemGateway>('WORK_ITEM_GATEWAY');
