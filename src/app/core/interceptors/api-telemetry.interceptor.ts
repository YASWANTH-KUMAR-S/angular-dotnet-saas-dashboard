import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Functional HTTP interceptor attaching Correlation ID and Bearer JWT token
 * to every outbound request targeting the .NET 8 Task API.
 */
export const apiTelemetryInterceptor: HttpInterceptorFn = (req, next) => {
  const correlationId = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const token = localStorage.getItem('pulseops_jwt');

  const headers: Record<string, string> = {
    'X-Correlation-Id': correlationId
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return next(req.clone({ setHeaders: headers }));
};
