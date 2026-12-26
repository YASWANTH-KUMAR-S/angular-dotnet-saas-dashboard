import { Component } from '@angular/core';

@Component({
  selector: 'app-architecture',
  standalone: true,
  template: `
    <h1>Architecture &amp; Scalability Design</h1>
    <p class="lead">Built to demonstrate enterprise Angular 19 patterns paired with a stateless, load-balanced ASP.NET Core 8 backend.</p>

    <div class="grid">
      <div class="card">
        <h3>Standalone Components &amp; Lazy Routes</h3>
        <p>Zero NgModules. Every feature route loads on demand to keep the initial production bundle small and fast.</p>
      </div>
      <div class="card">
        <h3>Angular Signals Store</h3>
        <p>Fine-grained reactivity via <code>signal()</code> and <code>computed()</code> drives KPI cards, filters, and CRUD updates without manual subscriptions.</p>
      </div>
      <div class="card">
        <h3>SOLID Dependency Inversion</h3>
        <p>Components depend on the <code>WORK_ITEM_GATEWAY</code> token—allowing instant switching between the zero-cost browser demo adapter and a live .NET 8 API.</p>
      </div>
      <div class="card">
        <h3>Telemetry Interceptor</h3>
        <p>Functional HTTP interceptor attaches <code>X-Correlation-Id</code> and Bearer JWT headers to every backend request.</p>
      </div>
    </div>

    <div class="card" style="margin-top:16px">
      <h3>Containerized Static Scaling</h3>
      <p style="color:var(--muted);font-size:13.5px;margin:0">Includes a multi-stage <code>Dockerfile</code> (Node build → NGINX Alpine static server with gzip + SPA fallback) plus a free GitHub Pages deployment pipeline via GitHub Actions.</p>
    </div>
  `,
  styles: [`
    h1 { margin: 0 0 6px; font-size: 26px; }
    .lead { color: var(--muted); margin: 0 0 20px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
    h3 { margin: 0 0 8px; font-size: 15px; }
    p { margin: 0; color: var(--muted); font-size: 13.5px; }
  `]
})
export class ArchitectureComponent {}
