import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WorkItemStore } from '../../core/services/work-item.store';
import { CreateWorkItemPayload, WorkItem, WorkItemPriority, WorkItemStatus } from '../../core/models/work-item.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="header">
      <div>
        <h1>Work Items CRUD</h1>
        <p>Create, filter, transition workflow status, edit, and delete tenant-scoped engineering items.</p>
      </div>
      <button class="btn btn-primary" (click)="openCreate()">+ New Work Item</button>
    </div>

    <div class="card filters">
      <input
        type="search"
        placeholder="Search title, description, or assignee..."
        [ngModel]="store.search()"
        (ngModelChange)="store.setSearch($event)" />
      <select [ngModel]="store.statusFilter()" (ngModelChange)="store.setStatusFilter($event)">
        <option value="All">All Statuses</option>
        <option value="Open">Open</option>
        <option value="InProgress">InProgress</option>
        <option value="Blocked">Blocked</option>
        <option value="Resolved">Resolved</option>
      </select>
      <select [ngModel]="store.priorityFilter()" (ngModelChange)="store.setPriorityFilter($event)">
        <option value="All">All Priorities</option>
        <option value="Critical">Critical</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
    </div>

    <div class="card table-wrap">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Assignee</th>
            <th>Due</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (item of store.filteredItems(); track item.id) {
            <tr>
              <td>
                <div class="item-title">{{ item.title }}</div>
                <div class="item-desc">{{ item.description }}</div>
              </td>
              <td><span [class]="'badge badge-' + item.priority.toLowerCase()">{{ item.priority }}</span></td>
              <td>
                <select class="status-select" [ngModel]="item.status" (ngModelChange)="onStatus(item.id, $event)">
                  <option value="Open">Open</option>
                  <option value="InProgress">InProgress</option>
                  <option value="Blocked">Blocked</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </td>
              <td>{{ item.assignee }}</td>
              <td class="mono">{{ item.dueDate }}</td>
              <td class="actions">
                <button class="btn" (click)="openEdit(item)">Edit</button>
                <button class="btn btn-danger" (click)="store.remove(item.id)">Delete</button>
              </td>
            </tr>
          } @empty {
            <tr><td colspan="6" class="empty">No matching work items. Try clearing filters or creating a new item.</td></tr>
          }
        </tbody>
      </table>
    </div>

    @if (modalOpen()) {
      <div class="backdrop" (click)="closeModal()">
        <div class="card modal" (click)="$event.stopPropagation()">
          <h2>{{ editingId() ? 'Edit Work Item' : 'Create Work Item' }}</h2>
          <form (ngSubmit)="save()">
            <label>Title *
              <input type="text" required minlength="3" maxlength="120" [(ngModel)]="form.title" name="title" />
            </label>
            <label>Description
              <textarea rows="3" [(ngModel)]="form.description" name="description"></textarea>
            </label>
            <div class="form-row">
              <label>Priority
                <select [(ngModel)]="form.priority" name="priority">
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </label>
              <label>Assignee
                <input type="text" [(ngModel)]="form.assignee" name="assignee" />
              </label>
              <label>Due Date
                <input type="date" [(ngModel)]="form.dueDate" name="dueDate" />
              </label>
            </div>
            @if (validationError()) {
              <p class="err">{{ validationError() }}</p>
            }
            <div class="modal-actions">
              <button type="button" class="btn" (click)="closeModal()">Cancel</button>
              <button type="submit" class="btn btn-primary">{{ editingId() ? 'Save Changes' : 'Create Item' }}</button>
            </div>
          </form>
        </div>
      </div>
    }
  `,
  styles: [`
    .header { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; margin-bottom: 18px; }
    .header h1 { margin: 0 0 4px; font-size: 26px; }
    .header p { margin: 0; color: var(--muted); font-size: 14px; }
    .filters { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 16px; padding: 14px; }
    .filters input, .filters select, .status-select, .modal input, .modal select, .modal textarea {
      background: var(--bg); color: var(--text); border: 1px solid #334155; border-radius: 8px; padding: 9px 11px; font-size: 13.5px;
    }
    .filters input { flex: 1; min-width: 220px; }
    .table-wrap { overflow-x: auto; padding: 0; }
    table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
    th, td { text-align: left; padding: 13px 15px; border-bottom: 1px solid var(--border); vertical-align: top; }
    th { color: var(--muted); font-size: 12px; text-transform: uppercase; letter-spacing: .04em; }
    .item-title { font-weight: 600; margin-bottom: 3px; }
    .item-desc { color: var(--muted); font-size: 12.5px; max-width: 340px; }
    .mono { font-family: ui-monospace, SFMono-Regular, monospace; font-size: 12.5px; }
    .actions { display: flex; gap: 6px; white-space: nowrap; }
    .empty { text-align: center; color: var(--muted); padding: 36px; }
    .backdrop {
      position: fixed; inset: 0; background: rgba(2, 6, 23, .72); display: flex;
      align-items: center; justify-content: center; padding: 16px; z-index: 40;
    }
    .modal { width: 100%; max-width: 540px; }
    .modal h2 { margin: 0 0 14px; font-size: 19px; }
    .modal label { display: flex; flex-direction: column; gap: 5px; font-size: 12.5px; color: var(--muted); margin-bottom: 12px; }
    .form-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px; }
    .err { color: #fda4af; font-size: 13px; margin: 4px 0 8px; }
  `]
})
export class TasksComponent {
  protected readonly store = inject(WorkItemStore);
  protected readonly modalOpen = signal(false);
  protected readonly editingId = signal<string | null>(null);
  protected readonly validationError = signal<string | null>(null);

  protected form: CreateWorkItemPayload = this.blankForm();

  protected openCreate(): void {
    this.editingId.set(null);
    this.form = this.blankForm();
    this.validationError.set(null);
    this.modalOpen.set(true);
  }

  protected openEdit(item: WorkItem): void {
    this.editingId.set(item.id);
    this.form = {
      title: item.title,
      description: item.description,
      priority: item.priority,
      assignee: item.assignee,
      dueDate: item.dueDate
    };
    this.validationError.set(null);
    this.modalOpen.set(true);
  }

  protected closeModal(): void {
    this.modalOpen.set(false);
  }

  protected onStatus(id: string, status: WorkItemStatus): void {
    this.store.transitionStatus(id, status);
  }

  protected save(): void {
    if (!this.form.title || this.form.title.trim().length < 3) {
      this.validationError.set('Title must be at least 3 characters.');
      return;
    }

    const id = this.editingId();
    if (id) {
      this.store.update(id, this.form);
    } else {
      this.store.create(this.form);
    }
    this.modalOpen.set(false);
  }

  private blankForm(): CreateWorkItemPayload {
    return {
      title: '',
      description: '',
      priority: 'Medium' as WorkItemPriority,
      assignee: 'Yaswanth K',
      dueDate: new Date().toISOString().slice(0, 10)
    };
  }
}
