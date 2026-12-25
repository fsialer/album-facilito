import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { HttpExceptionFilter } from './common/http-exception.filter.js';
import { ResponseInterceptor } from './common/interceptors/response.interceptor.js';
import { validationExceptionFactory } from './common/pipes/validation-exception.factory.js';

const JWT_SECRET_DEV_FALLBACK = 'albumcito-dev-secret-change-me-in-production';

function validateJwtSecret() {
  if (
    process.env.NODE_ENV === 'production' &&
    (!process.env.JWT_SECRET || process.env.JWT_SECRET === JWT_SECRET_DEV_FALLBACK)
  ) {
    throw new Error(
      'JWT_SECRET must be set to a strong value in production; refusing to start with the development fallback',
    );
  }
}

async function bootstrap() {
  validateJwtSecret();
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  // Allow the frontend (Next.js on http://localhost:3000) to consume this API.
  // `credentials: true` is required so the browser sends/receives the httpOnly auth cookie.
  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  });
  app.useGlobalFilters(new HttpExceptionFilter());

  // Global validation pipe: validates and transforms request bodies into DTO
  // instances, strips non-whitelisted properties, and rejects invalid payloads
  // with a 400 Bad Request before they reach the controller. Validation errors
  // use the standard error shape plus structured per-field `errors` details.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      exceptionFactory: validationExceptionFactory,
    }),
  );

  // Global response interceptor: wraps every successful response in the
  // standard `{ data, timestamp }` envelope.
  app.useGlobalInterceptors(new ResponseInterceptor());

  // Swagger / OpenAPI documentation. Mounted at /docs (e.g.
  // http://localhost:3001/docs).
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Albumcito Facilito API')
    .setDescription(
      'API for Cody\'s sticker album collection. Browse albums and stickers, ' +
      'track which stickers you own, and manage your collection. ' +
      'Auth uses an httpOnly cookie named `token`.',
    )
    .setVersion('1.0.0')
    .addCookieAuth('token')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('/docs', app, document);

  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();
