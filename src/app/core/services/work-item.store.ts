import { computed, inject, Injectable, signal } from '@angular/core';
import {
  CreateWorkItemPayload,
  DashboardMetrics,
  WorkItem,
  WorkItemPriority,
  WorkItemStatus
} from '../models/work-item.model';
import { WORK_ITEM_GATEWAY } from './work-item-gateway';

/**
 * Reactive Angular Signals state store for tenant-scoped work items.
 * Encapsulates mutations and exposes read-only derived metrics via computed().
 */
@Injectable({ providedIn: 'root' })
export class WorkItemStore {
  private readonly gateway = inject(WORK_ITEM_GATEWAY);

  private readonly _items = signal<WorkItem[]>([]);
  private readonly _tenantId = signal<string>('acme');
  private readonly _search = signal<string>('');
  private readonly _statusFilter = signal<WorkItemStatus | 'All'>('All');
  private readonly _priorityFilter = signal<WorkItemPriority | 'All'>('All');
  private readonly _toast = signal<string | null>(null);

  readonly mode = this.gateway.mode;
  readonly tenantId = this._tenantId.asReadonly();
  readonly search = this._search.asReadonly();
  readonly statusFilter = this._statusFilter.asReadonly();
  readonly priorityFilter = this._priorityFilter.asReadonly();
  readonly toast = this._toast.asReadonly();

  readonly filteredItems = computed(() => {
    const q = this._search().trim().toLowerCase();
    const status = this._statusFilter();
    const priority = this._priorityFilter();

    return this._items().filter((item) => {
      const matchesStatus = status === 'All' || item.status === status;
      const matchesPriority = priority === 'All' || item.priority === priority;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.assignee.toLowerCase().includes(q);
      return matchesStatus && matchesPriority && matchesSearch;
    });
  });

  readonly metrics = computed<DashboardMetrics>(() => {
    const list = this._items();
    const total = list.length;
    const open = list.filter((i) => i.status === 'Open').length;
    const inProgress = list.filter((i) => i.status === 'InProgress').length;
    const blocked = list.filter((i) => i.status === 'Blocked').length;
    const resolved = list.filter((i) => i.status === 'Resolved').length;
    const criticalCount = list.filter((i) => i.priority === 'Critical').length;
    const completionRate = total === 0 ? 0 : Math.round((resolved / total) * 100);
    return { total, open, inProgress, blocked, resolved, criticalCount, completionRate };
  });

  load(): void {
    this.gateway.list(this._tenantId()).subscribe((items) => this._items.set(items));
  }

  switchTenant(tenantId: string): void {
    this._tenantId.set(tenantId);
    this.load();
    this.showToast(`Switched tenant workspace to "${tenantId}"`);
  }

  setSearch(value: string): void { this._search.set(value); }
  setStatusFilter(value: WorkItemStatus | 'All'): void { this._statusFilter.set(value); }
  setPriorityFilter(value: WorkItemPriority | 'All'): void { this._priorityFilter.set(value); }

  create(payload: CreateWorkItemPayload): void {
    this.gateway.create(this._tenantId(), payload).subscribe((created) => {
      this._items.update((curr) => [created, ...curr]);
      this.showToast(`Created "${created.title}"`);
    });
  }

  update(id: string, payload: CreateWorkItemPayload): void {
    this.gateway.update(id, payload).subscribe((updated) => {
      this._items.update((curr) => curr.map((item) => (item.id === id ? updated : item)));
      this.showToast(`Updated "${updated.title}"`);
    });
  }

  transitionStatus(id: string, status: WorkItemStatus): void {
    this.gateway.transitionStatus(id, status).subscribe((updated) => {
      this._items.update((curr) => curr.map((item) => (item.id === id ? updated : item)));
      this.showToast(`Moved "${updated.title}" to ${status}`);
    });
  }

  remove(id: string): void {
    const target = this._items().find((i) => i.id === id);
    this.gateway.remove(id).subscribe(() => {
      this._items.update((curr) => curr.filter((item) => item.id !== id));
      this.showToast(`Deleted "${target?.title ?? id}"`);
    });
  }

  private showToast(message: string): void {
    this._toast.set(message);
    setTimeout(() => {
      if (this._toast() === message) {
        this._toast.set(null);
      }
    }, 2800);
  }
}
