import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';

/**
 * Filtro de excepciones global para estandarizar el formato de error de la API.
 *
 * - Mantiene `statusCode` y `message` (campos que el frontend ya consume) para no romper el contrato actual.
 * - Añade `timestamp` y `path` para facilitar el debugging.
 * - En producción no expone stack traces internos ni mensajes de excepción no-HTTP (evita filtración de información).
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest();

    let statusCode = 500;
    let message = 'Internal server error';
    const extra: Record<string, unknown> = {};

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (exceptionResponse && typeof exceptionResponse === 'object') {
        const responseObj = exceptionResponse as Record<string, unknown>;
        message = (responseObj.message ?? exception.message) as string;
        // Preserve extra fields (e.g. `errors` from validation exceptions)
        // without letting them override the standard fields below.
        const { message: _message, ...rest } = responseObj;
        // `_message` is intentionally unused; `message` was extracted above.
        void _message;
        Object.assign(extra, rest);
      } else {
        message = exception.message;
      }
    } else if (exception instanceof Error) {
      this.logger.error(exception.stack);
      message =
        process.env.NODE_ENV === 'production'
          ? 'Internal server error'
          : exception.message;
    }

    response.status(statusCode).json({
      ...extra,
      statusCode,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
