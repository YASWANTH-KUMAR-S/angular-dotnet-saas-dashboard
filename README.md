# PulseOps — Angular 19 + Signals SaaS Dashboard

Modern **Angular 19** standalone enterprise dashboard featuring **Signals state management**, **lazy-loaded routes**, **multi-tenant CRUD**, **functional HTTP interceptors**, and **SOLID Dependency Inversion** so the UI runs live at zero cost on **GitHub Pages** or connects straight to a `.NET 8` REST API.

## Architecture

```mermaid
flowchart LR
    UI["Standalone Angular 19 Components"] --> Store["WorkItemStore (Signals + computed())"]
    Store --> Contract["WORK_ITEM_GATEWAY (DI Token)"]
    Contract --> Demo["LocalDemoWorkItemGateway (Zero-Cost Browser Mode)"]
    Contract -.-> Api["HttpWorkItemGateway (.NET 8 Multi-JWT API)"]
```

## Key Highlights
- **Angular 19 Standalone + Lazy Loading:** Zero NgModules; fast production builds.
- **Signals Store:** Fine-grained reactive KPI metrics, filtering, search, and CRUD state.
- **SOLID / Clean Separation:** `WORK_ITEM_GATEWAY` decouples UI from transport layer.
- **HTTP Telemetry Interceptor:** Attaches `X-Correlation-Id` and Bearer JWT token headers.
- **Free Live Hosting:** `.github/workflows/pages.yml` builds and publishes the live interactive app directly to **GitHub Pages** at zero cost.

## Run Locally
```bash
npm install
npm start
```
Then open `http://localhost:4200`.

## Container Build
```bash
docker build -t pulseops-dashboard .
docker run -p 8081:80 pulseops-dashboard
```
