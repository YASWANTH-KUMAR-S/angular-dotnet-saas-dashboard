import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CreateWorkItemPayload, WorkItem, WorkItemStatus } from '../models/work-item.model';
import { WorkItemGateway } from './work-item-gateway';

const STORAGE_KEY = 'pulseops_demo_workitems_v1';

const SEED_ITEMS: WorkItem[] = [
  {
    id: 'wi-1001',
    tenantId: 'acme',
    title: 'Multi-JWT issuer routing rollout',
    description: 'Configure dynamic tenant issuer selection with SSO coexistence.',
    priority: 'Critical',
    status: 'InProgress',
    assignee: 'Yaswanth K',
    dueDate: '2026-12-29',
    version: 2,
    updatedAt: new Date().toISOString()
  },
  {
    id: 'wi-1002',
    tenantId: 'acme',
    title: 'Redis distributed cache integration',
    description: 'Enable shared item cache across 3 load-balanced API replicas.',
    priority: 'High',
    status: 'Open',
    assignee: 'Platform Team',
    dueDate: '2026-12-31',
    version: 1,
    updatedAt: new Date().toISOString()
  },
  {
    id: 'wi-1003',
    tenantId: 'acme',
    title: 'Angular 19 Signals store migration',
    description: 'Replace legacy local component subscriptions with computed signals.',
    priority: 'Medium',
    status: 'Resolved',
    assignee: 'Frontend Team',
    dueDate: '2026-12-25',
    version: 3,
    updatedAt: new Date().toISOString()
  },
  {
    id: 'wi-1004',
    tenantId: 'acme',
    title: 'RAG duplicate detection audit queue',
    description: 'Decouple cosine similarity scans into an async background worker.',
    priority: 'High',
    status: 'Open',
    assignee: 'AI Platform',
    dueDate: '2027-01-04',
    version: 1,
    updatedAt: new Date().toISOString()
  },
  {
    id: 'wi-2001',
    tenantId: 'contoso',
    title: 'Tenant rate-limit tuning (NGINX)',
    description: 'Benchmark burst=20 under concurrent read traffic across pods.',
    priority: 'Medium',
    status: 'Blocked',
    assignee: 'SRE Ops',
    dueDate: '2027-01-02',
    version: 2,
    updatedAt: new Date().toISOString()
  }
];

/**
 * Zero-cost browser persistence adapter so the GitHub Pages live demo
 * works completely interactively with no paid backend required.
 */
@Injectable({ providedIn: 'root' })
export class LocalDemoWorkItemGateway implements WorkItemGateway {
  readonly mode = 'demo' as const;

  private readStore(): WorkItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as WorkItem[];
      }
    } catch {
      // Ignore storage parsing errors and fall back to seed records.
    }
    this.writeStore(SEED_ITEMS);
    return [...SEED_ITEMS];
  }

  private writeStore(items: WorkItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors in restricted browsing contexts.
    }
  }

  list(tenantId: string): Observable<WorkItem[]> {
    const items = this.readStore().filter((item) => item.tenantId === tenantId);
    return of(items);
  }

  create(tenantId: string, payload: CreateWorkItemPayload): Observable<WorkItem> {
    const next: WorkItem = {
      id: `wi-${Math.floor(1000 + Math.random() * 9000)}`,
      tenantId,
      title: payload.title.trim(),
      description: payload.description.trim(),
      priority: payload.priority,
      status: 'Open',
      assignee: payload.assignee.trim() || 'Unassigned',
      dueDate: payload.dueDate || new Date().toISOString().slice(0, 10),
      version: 1,
      updatedAt: new Date().toISOString()
    };
    const all = [next, ...this.readStore()];
    this.writeStore(all);
    return of(next);
  }

  update(id: string, payload: CreateWorkItemPayload): Observable<WorkItem> {
    const all = this.readStore();
    const index = all.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new Error(`Work item ${id} not found.`);
    }
    const updated: WorkItem = {
      ...all[index],
      title: payload.title.trim(),
      description: payload.description.trim(),
      priority: payload.priority,
      assignee: payload.assignee.trim() || 'Unassigned',
      dueDate: payload.dueDate || all[index].dueDate,
      version: all[index].version + 1,
      updatedAt: new Date().toISOString()
    };
    all[index] = updated;
    this.writeStore(all);
    return of(updated);
  }

  transitionStatus(id: string, status: WorkItemStatus): Observable<WorkItem> {
    const all = this.readStore();
    const index = all.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new Error(`Work item ${id} not found.`);
    }
    const updated: WorkItem = {
      ...all[index],
      status,
      version: all[index].version + 1,
      updatedAt: new Date().toISOString()
    };
    all[index] = updated;
    this.writeStore(all);
    return of(updated);
  }

  remove(id: string): Observable<void> {
    const remaining = this.readStore().filter((item) => item.id !== id);
    this.writeStore(remaining);
    return of(undefined);
  }
}
