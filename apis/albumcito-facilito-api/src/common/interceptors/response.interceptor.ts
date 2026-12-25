import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * Standard success envelope produced by the API.
 */
export interface ApiResponse<T = unknown> {
  data: T;
  timestamp: string;
}

/**
 * Wraps every successful response in a standard envelope:
 * `{ data: <payload>, timestamp: <ISO string> }`.
 *
 * Error responses are handled by the global HttpExceptionFilter and are not
 * touched by this interceptor. Handlers that return `undefined` (e.g. 204)
 * are left untouched so Nest can set the appropriate empty status.
 */
@Injectable()
export class ResponseInterceptor<T = unknown>
  implements NestInterceptor<T, ApiResponse<T>>
{
  intercept(_context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((data) => {
        if (data === undefined) {
          return data;
        }
        return {
          data,
          timestamp: new Date().toISOString(),
        };
      }),
    );
  }
}
