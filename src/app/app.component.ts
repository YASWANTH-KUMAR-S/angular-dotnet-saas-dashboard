import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { WorkItemStore } from './core/services/work-item.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="shell">
      <header class="topbar">
        <div class="brand">
          <span class="dot"></span>
          <strong>PulseOps</strong>
          <span class="pill">Angular 19 + Signals</span>
        </div>

        <nav class="nav">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Dashboard</a>
          <a routerLink="/tasks" routerLinkActive="active">Work Items CRUD</a>
          <a routerLink="/architecture" routerLinkActive="active">Architecture</a>
        </nav>

        <div class="tenant-box">
          <label for="tenantSelect">Tenant</label>
          <select id="tenantSelect" [value]="store.tenantId()" (change)="onTenantChange($event)">
            <option value="acme">acme</option>
            <option value="contoso">contoso</option>
          </select>
        </div>
      </header>

      <main class="content">
        <router-outlet />
      </main>

      @if (store.toast()) {
        <div class="toast">{{ store.toast() }}</div>
      }
    </div>
  `,
  styles: [`
    .shell { min-height: 100vh; display: flex; flex-direction: column; }
    .topbar {
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
      padding: 14px 24px; background: rgba(15, 23, 42, .92);
      border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 20;
      flex-wrap: wrap;
    }
    .brand { display: flex; align-items: center; gap: 10px; font-size: 16px; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 12px var(--accent); }
    .pill { font-size: 11px; font-weight: 600; color: #6ee7b7; background: var(--accent-soft); padding: 3px 9px; border-radius: 999px; }
    .nav { display: flex; gap: 6px; }
    .nav a {
      padding: 7px 12px; border-radius: 8px; font-size: 13.5px; color: var(--muted); font-weight: 500;
    }
    .nav a.active, .nav a:hover { background: var(--surface-2); color: var(--text); }
    .tenant-box { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--muted); }
    .tenant-box select {
      background: var(--surface-2); color: var(--text); border: 1px solid var(--border);
      border-radius: 8px; padding: 6px 10px; font-weight: 600;
    }
    .content { max-width: 1180px; width: 100%; margin: 0 auto; padding: 26px 20px 64px; flex: 1; }
    .toast {
      position: fixed; right: 20px; bottom: 20px; background: #064e3b; color: #d1fae5;
      border: 1px solid #10b981; padding: 11px 16px; border-radius: 10px; font-size: 13.5px; font-weight: 600;
      box-shadow: 0 10px 30px rgba(0, 0, 0, .4);
    }
  `]
})
export class AppComponent implements OnInit {
  protected readonly store = inject(WorkItemStore);

  ngOnInit(): void {
    this.store.load();
  }

  protected onTenantChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.store.switchTenant(value);
  }
}
