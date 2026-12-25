# Backend API — Albumcito Facilito

Part of the [Albumcito Facilito](../../../CLAUDE.md) application: an application to collect albums of Cody, checking the stickers of the album.

## Purpose

The backend API serves album and sticker data and manages users' sticker collections — which stickers a user owns and which are still missing to complete the album.

It is one of the two pieces of the application, alongside the frontend application at `apps/albumcito-facilito-app`.

## Location

`apis/albumcito-facilito-api`

## Technology

- **Framework**: [NestJS](https://docs.nestjs.com) v11 (TypeScript)
- **Runtime adapter**: `@nestjs/platform-express` (Express)
- **Language**: TypeScript (`~5.8`), ESM (`"type": "module"`)
- **Package manager**: pnpm (workspace, root `pnpm-workspace.yaml`)
- **Task runner**: turbo (root `turbo.json`)
- **Test runner**: vitest (`vitest run`)
- **BDD/Gherkin**: Cucumber.js (`@cucumber/cucumber`) + **tsx** for feature specs under `features/*.feature` and step definitions under `src/bdd/step-definitions/`, executed through vitest (`vitest run`).
- **API documentation**: Swagger/OpenAPI via `@nestjs/swagger` + `swagger-ui-express`. Mounted at `/docs` (e.g. `http://localhost:3001/docs`) in `src/main.ts`. See the Swagger section below.
- **Authentication**: JWT in httpOnly cookies; passwords hashed with bcryptjs. Env var `JWT_SECRET` (dev fallback provided). API listens on `PORT` (env var) or defaults to `3001`.

### Cookie security

The auth cookie (`token`) is set with `httpOnly: true`, `sameSite: 'lax'`, and `path: '/'`. The `secure` flag is enabled only when `NODE_ENV === 'production'`, so the cookie travels over HTTPS in production. When deploying to production, ensure the API is served over HTTPS and that `NODE_ENV=production` is set; otherwise the cookie will not be marked `secure` and could be sent over plain HTTP.
- **Onboarding**: every user has an `onboarding` field (`boolean | null`, set to `false` on account creation) plus `createdAt` and `onboardingCompletedAt` timestamps (`number | null`). When a user adds their first sticker, `onboardingCompletedAt` is stamped and the creation→first-sticker duration is computed as `onboardingCompletedAt - createdAt`.
- **Linter**: ESLint 9 flat config (`eslint.config.cjs`)
- **Formatter**: Prettier (`.prettierrc`)

## Development

Run from this directory (`apis/albumcito-facilito-api`):

| Script | Purpose |
|--------|---------|
| `pnpm dev` | Start the dev server with `tsx watch` on `src/main.ts` (hot reload) |
| `pnpm build` | Compile TypeScript to `dist/` via `tsc` |
| `pnpm start` | Run the compiled app (`node dist/main.js`) |
| `pnpm test` | Run vitest once (`vitest run`) |
| `pnpm lint` | Run ESLint over `.ts` files |

The API listens on `PORT` (env var) or defaults to `3001`. Entry point: `src/main.ts` bootstraps `AppModule` with `NestFactory.create(AppModule)`.

## Project conventions

- Keep API contracts (routes, request/response shapes, error format) documented here or in a Postman collection beside the code.

### Error format

All error responses follow a standardized shape produced by the global `HttpExceptionFilter` (`src/common/http-exception.filter.ts`):

```json
{
  "statusCode": 401,
  "message": "Not authenticated",
  "timestamp": "2026-12-24T21:58:00.000Z",
  "path": "/collections/me"
}
```

Fields:

| Field | Description |
|-------|-------------|
| `statusCode` | HTTP status code of the response (e.g. `400`, `401`, `404`, `409`, `500`) |
| `message` | Human-readable error message |
| `timestamp` | ISO 8601 timestamp when the error occurred |
| `path` | Request path that triggered the error |

HTTP exceptions (`HttpException` subclasses) preserve their original `statusCode` and `message`. Non-HTTP exceptions are mapped to `500` with `message: "Internal server error"` in production to avoid leaking internal stack traces; in development the original `exception.message` is shown.

The filter preserves any extra fields carried on an exception response (e.g. `errors`) without letting them override the standard fields. Validation errors produced by the global `ValidationPipe` (`src/main.ts`, `exceptionFactory`) add a structured `errors` array:

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "timestamp": "2026-12-24T21:58:00.000Z",
  "path": "/collections/me/stickers",
  "errors": [
    { "field": "stickerId", "messages": ["stickerId is required"] }
  ]
}
```

### Response envelope (success)

All successful responses are wrapped globally by `ResponseInterceptor` (`src/common/interceptors/response.interceptor.ts`) in a standard envelope:

```json
{
  "data": <payload>,
  "timestamp": "2026-12-24T21:58:00.000Z"
}
```

This applies to every endpoint (albums, stickers, collections, auth, onboarding). Handlers returning `undefined` are left untouched.

### Validation messages

Validation wording is centralized in `src/common/validation-messages.ts` (`VALIDATION_MESSAGES`). Request DTOs are classes with class-validator decorators referencing these constants:

- `src/users/user.dto.ts`: `CreateUserDto`, `LoginDto` (+ `User` entity)
- `src/collections/collection.dto.ts`: `AddStickerDto`

### Swagger / OpenAPI documentation

The API exposes an interactive Swagger UI generated from NestJS/Swagger decorators.

- **Dependencies**: `@nestjs/swagger` (runtime), `swagger-ui-express` (runtime), `@types/swagger-ui-express` (dev). Install with `pnpm add @nestjs/swagger swagger-ui-express` and `pnpm add -D @types/swagger-ui-express`.
- **Setup**: `src/main.ts` builds a `DocumentBuilder` (title "Albumcito Facilito API", version `1.0.0`, cookie auth scheme for the `token` cookie) and calls `SwaggerModule.createDocument(app, config)` then `SwaggerModule.setup('/docs', app, document)`.
- **Mount path**: `/docs` — open `http://localhost:3001/docs` to browse the interactive UI. The same document is used to serve the OpenAPI spec.
- **Decorators**: All controllers and DTOs carry Swagger decorators:
  - `@ApiTag` per controller (`api`, `albums`, `auth`, `collections`).
  - `@ApiOperation`, `@ApiResponse`, `@ApiParam`, `@ApiBody`, `@ApiCookieAuth` on endpoints.
  - `@ApiProperty` / `@ApiPropertyOptional` on DTOs (`CreateUserDto`, `LoginDto`, `AddStickerDto`, `User`) and on the `Album` / `Sticker` classes (converted from interfaces to classes so schemas are generated).
- **Response envelope**: successful responses are wrapped by `ResponseInterceptor` in `{ data, timestamp }`; endpoint `type:` declarations document the payload (e.g. `Album`, `[Sticker]`), with the envelope noted in the operation description.
- **Error responses**: documented with status codes (200, 400, 401, 404, 409) following the standard `{ statusCode, message, timestamp, path }` shape produced by `HttpExceptionFilter`.
- **Tests**: `src/swagger.spec.ts` (vitest) verifies the document is generated with all paths and schemas. Gherkin feature `features/swagger.feature` + step definitions `src/bdd/step-definitions/swagger.steps.ts` assert the same; both run under `pnpm test`.


### Domain exceptions

Domain exceptions live in `src/common/exceptions/` and extend `DomainException` (base, extends `HttpException`). Each carries a status code and a message:

| Exception | Status | Message |
|-----------|--------|---------|
| `AlbumNotFoundException` | 404 | `Album with id <id> not found` |
| `StickerNotFoundException` | 404 | `Sticker with id <id> not found` |
| `UserNotFoundException` | 404 | `User not found` (or `User with id <id> not found`) |
| `StickerAlreadyOwnedException` | 409 | `Sticker with id <id> is already in the collection` |
| `InvalidCredentialsException` | 401 | `Invalid email or password` |

Services and controllers throw these consistently. Failed login now returns **401** (previously 404) to avoid user enumeration.

Changes to status codes, message wording, or the error/response shape require a matching update in `apps/albumcito-facilito-app`.
- Changes that affect the frontend (new fields, renamed endpoints, new status codes) require a matching update in `apps/albumcito-facilito-app`.
- Add tests for new endpoints and run them before pushing.
- Add new API behaviors as Gherkin `.feature` files under `features/` with step definitions under `src/bdd/step-definitions/`; they run as part of `pnpm test`.
- NestJS packages (`@nestjs/core`, `@nestjs/common`, `@nestjs/testing`, `@nestjs/cli`, `@nestjs/schematics`, `@nestjs/platform-express`) share the same major version; bump them together.
- Import paths use `.js` extensions (ESM style), e.g. `./app.module.js`.

## Files

```
src/
  main.ts          # Bootstrap: NestFactory.create(AppModule), listen on PORT; wires ValidationPipe exceptionFactory + global ResponseInterceptor + Swagger/OpenAPI document mounted at /docs
  app.module.ts    # Root NestJS module (imports AlbumsModule)
  app.controller.ts# Example controller with a GET route
  app.service.ts   # Example injectable service
  app.controller.spec.ts  # vitest test for the controller
  common/          # cross-cutting concerns
    http-exception.filter.ts   # global error filter (standard shape; preserves extra fields like `errors`)
    validation-messages.ts     # centralized class-validator message constants (VALIDATION_MESSAGES)
    exceptions/                # domain exceptions (HttpException subclasses)
      index.ts, domain.exception.ts, album-not-found.exception.ts,
      sticker-not-found.exception.ts, user-not-found.exception.ts,
      sticker-already-owned.exception.ts, invalid-credentials.exception.ts
    interceptors/              # response interceptors
      response.interceptor.ts  # wraps success in { data, timestamp }
    pipes/                     # custom pipe factories
      validation-exception.factory.ts  # ValidationPipe exceptionFactory (400 + per-field errors)
    cookie.constant.ts
    user-id.decorator.ts
  albums/          # Albums feature module
    albums.controller.spec.ts  # vitest test for the albums controller
    albums.service.spec.ts   # vitest test for the albums service
    albums.module.ts   # AlbumsModule (controller + service)
    albums.controller.ts # GET /albums, /top-stickers, /random-sticker, /top-liked-albums, GET /albums/:id, GET /albums/:id/stickers, POST /:id/like, POST /:id/unlike, POST /:id/stickers/:stickerId/like, POST /:id/stickers/:stickerId/unlike
    albums.service.ts    # in-memory album/sticker data
    album.dto.ts       # Album and Sticker interfaces
  auth/            # Authentication module
    auth.module.ts     # AuthModule (imports UsersModule)
    auth.controller.ts # POST /auth/signup, POST /auth/login, POST /auth/logout, GET /auth/me
    auth.service.ts    # signup/login/logout/me logic, JWT sign/verify
    jwt.util.ts        # JWT sign/verify helpers (HS256, JWT_SECRET env)
    auth.guard.ts      # JWT AuthGuard (extracts user from httpOnly cookie)
collections/       # User sticker collection module
    collections.module.ts   # CollectionsModule (imports AlbumsModule, UsersModule)
    collections.controller.ts # GET /collections/me, GET /collections/me/onboarding, POST /collections/me/stickers
    collections.service.ts  # in-memory user sticker ownership + onboarding timing event
    collection.dto.ts       # AddStickerDto class (class-validator)
  collections.service.spec.ts  # vitest test for the collections service
  collections.controller.spec.ts  # vitest test for the collections controller
users/           # Users module
  users.module.ts    # UsersModule (provides UsersService)
  users.service.ts   # in-memory user store, findByEmail, create, validatePassword
  user.dto.ts        # User, CreateUserDto, LoginDto classes (class-validator)
  user.dto.spec.ts   # vitest test for the user DTOs
  bdd/             # Cucumber.js step definitions
    step-definitions/  # album.steps.ts, auth.steps.ts, collections.steps.ts, engagement.steps.ts, exceptions.steps.ts
    exceptions.feature.spec.ts  (+ album.feature.spec.ts, auth.feature.spec.ts, collections.feature.spec.ts)
features/          # Gherkin feature files
  album.feature, albums.feature, auth.feature, collections.feature, exceptions.feature, onboarding.feature, engagement.feature
```

See the root `CLAUDE.md` for the full product overview and repository layout.

## Agent usage

For backend development work (writing or modifying NestJS modules, controllers, services, DTOs, guards, interceptors, pipes, tests, or Gherkin/BDD flows), invoke the `backend-architecture` subagent (type `/backend-architecture`). It reads this CLAUDE.md as its source of truth and follows all conventions defined here.
