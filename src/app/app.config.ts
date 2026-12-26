import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { apiTelemetryInterceptor } from './core/interceptors/api-telemetry.interceptor';
import { WORK_ITEM_GATEWAY } from './core/services/work-item-gateway';
import { LocalDemoWorkItemGateway } from './core/services/local-demo-gateway.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([apiTelemetryInterceptor])),
    // Zero-cost GitHub Pages demo adapter. Swap to an HttpWorkItemGateway to connect live .NET 8 API.
    { provide: WORK_ITEM_GATEWAY, useExisting: LocalDemoWorkItemGateway }
  ]
};
