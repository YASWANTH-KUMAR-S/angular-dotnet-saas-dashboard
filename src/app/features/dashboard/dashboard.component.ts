import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkItemStore } from '../../core/services/work-item.store';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div>
        <h1>Enterprise SaaS Operations Dashboard</h1>
        <p>Live interactive <strong>Angular 19 Standalone + Signals</strong> demo backed by a SOLID gateway contract designed to pair with the <code>dotnet-secure-task-api</code> backend.</p>
      </div>
      <a class="btn btn-primary" routerLink="/tasks">Open Work Items CRUD →</a>
    </section>

    <div class="kpi-grid">
      <div class="card kpi"><span>Total Items</span><strong>{{ store.metrics().total }}</strong></div>
      <div class="card kpi"><span>Open</span><strong class="info">{{ store.metrics().open }}</strong></div>
      <div class="card kpi"><span>In Progress</span><strong class="warn">{{ store.metrics().inProgress }}</strong></div>
      <div class="card kpi"><span>Blocked</span><strong class="danger">{{ store.metrics().blocked }}</strong></div>
      <div class="card kpi"><span>Completion Rate</span><strong class="ok">{{ store.metrics().completionRate }}%</strong></div>
    </div>

    <div class="two-col">
      <div class="card">
        <h3>Completion Progress ({{ store.tenantId() }})</h3>
        <div class="bar-wrap">
          <div class="bar-fill" [style.width.%]="store.metrics().completionRate"></div>
        </div>
        <p class="hint">{{ store.metrics().resolved }} of {{ store.metrics().total }} tenant-scoped work items resolved. Mode: <code>{{ store.mode }}</code> (zero-cost browser persistence).</p>
      </div>

      <div class="card">
        <h3>Recent Activity</h3>
        <div class="list">
          @for (item of store.filteredItems().slice(0, 4); track item.id) {
            <div class="row">
              <div>
                <div class="title">{{ item.title }}</div>
                <div class="meta">{{ item.assignee }} • v{{ item.version }}</div>
              </div>
              <span class="badge" [class]="'badge badge-' + item.status.toLowerCase()">{{ item.status }}</span>
            </div>
          } @empty {
            <p class="hint">No items found for this tenant.</p>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hero { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; margin-bottom: 22px; }
    .hero h1 { margin: 0 0 6px; font-size: 28px; }
    .hero p { margin: 0; color: var(--muted); max-width: 660px; font-size: 14.5px; }
    .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 14px; margin-bottom: 18px; }
    .kpi span { display: block; color: var(--muted); font-size: 12.5px; margin-bottom: 6px; }
    .kpi strong { font-size: 30px; font-weight: 800; }
    .info { color: var(--info); } .warn { color: var(--warn); } .danger { color: var(--danger); } .ok { color: var(--accent); }
    .two-col { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 14px; }
    h3 { margin: 0 0 14px; font-size: 15.5px; }
    .bar-wrap { height: 14px; background: #1e293b; border-radius: 999px; overflow: hidden; margin-bottom: 12px; }
    .bar-fill { height: 100%; background: linear-gradient(90deg, #10b981, #38bdf8); transition: width .25s ease; }
    .hint { color: var(--muted); font-size: 13px; margin: 0; }
    .list { display: flex; flex-direction: column; gap: 10px; }
    .row { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--border); }
    .row:last-child { border-bottom: none; padding-bottom: 0; }
    .title { font-size: 13.5px; font-weight: 600; }
    .meta { font-size: 12px; color: var(--muted); }
  `]
})
export class DashboardComponent {
  protected readonly store = inject(WorkItemStore);
}
