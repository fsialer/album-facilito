import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';import { AppModule } from './app.module.js';

async function bootstrap() {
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
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
