# Bus Tracking API

NestJS service for tracking fleets, routes, and drivers with MongoDB, JWT auth, geo queries, and Swagger docs.

## Built-in features

- Modular architecture: `auth`, `users`, `buses`, `routes`, plus shared config and filters.
- JWT authentication: register/login, bcrypt-hashed passwords, `JwtAuthGuard`, global logging/response interceptors.
- Geo-aware models: 2dsphere indexes, `$geoNear`, and structured DTOs enable reliable nearby and routing APIs.
- Production readiness: validation pipes, structured error/responses, logging interceptor, Swagger UI, and Docker support.

## Quick start (local development)

1. Copy `.env.example` → `.env` and adjust secrets or ports if needed.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start Nest in development mode:

   ```bash
   npm run start:dev
   ```

   The app uses `PORT` (default `3000`) and `API_PREFIX` (default `api`). Swagger is at `http://localhost:3000/api/docs`.

## Docker Compose

1. Make sure `.env` exists and contains the Mongo connection plus JWT secrets.
2. Launch both Mongo and the Nest API:

   ```bash
   docker compose up --build
   ```

3. Access the services:

   - Mongo: `localhost:27017` (service named `mongo`, backed by `mongo-data` volume).
   - API: `localhost:3000` with prefix (`/api/`) and docs at `/api/docs`.
4. Tear down:

   ```bash
   docker compose down
   ```

## Bringing up Mongo manually

- If you prefer not to use Compose, start Mongo separately:

  ```bash
  docker run --name bus-tracking-mongo -p 27017:27017 -d mongo:7
  ```

- Verify connectivity by hitting `mongodb://localhost:27017/bus-tracking` (use the same URI in `.env`).
- When finished, stop and remove the container:

  ```bash
  docker stop bus-tracking-mongo && docker rm bus-tracking-mongo
  ```

## Environment variables

```dotenv
MONGO_URI=mongodb://localhost:27017/bus-tracking
MONGO_DB_NAME=bus-tracking
JWT_SECRET=super-secret-key
JWT_EXPIRES_IN=1h
API_PREFIX=api
APP_NAME=Bus Tracking API
APP_VERSION=1.0.0
PORT=3000
```

## API highlights

- `POST /auth/register` / `POST /auth/login`: register drivers/ops users and receive `{ accessToken, user, expiresIn }`.
- Protected endpoints (bearer `Authorization`) for buses/routes: `POST /buses`, `GET /buses`, `PATCH /buses/:id/location`, `GET /buses/nearby`, `POST /routes`, `GET /routes`.
- `GET /` returns service metadata from `AppController`.
- Swagger docs at `/api/docs` describe DTOs and secure routes (use “Authorize” to inject a JWT).

## Testing

```bash
npm run test
npm run test:e2e
npm run test:cov
```

## Logging & observability

- All requests pass through `LoggingInterceptor` (logs method/URL/status/duration) and `ResponseInterceptor`.
- `AllExceptionsFilter` normalizes error payloads (`status: error` with meta) so clients see consistent structures.

## Troubleshooting

- `ECONNREFUSED 127.0.0.1:27017` = Mongo isn’t running. Start Docker Compose or a local Mongo instance before running Nest.
- Update `.env` and restart if you change secrets, ports, or Mongo URI.

## Next steps

- Add Postman/Newman collection by exporting from Swagger once you have working auth tokens.
- Connect a monitoring/log aggregation tool (e.g., Grafana, Datadog) to consume the logs emitted by the logging interceptor or pipe them to a file/e2e system for production readiness.
