# Deployment Guide

## Project Architecture

Book Haven is deployed using:
- **Frontend:** React + Vite, hosted as a Render Static Site.
- **Backend:** NestJS API, hosted as a Render Web Service.
- **Database:** PostgreSQL hosted on Neon.

## 1. Deploy the Backend API

1. Push the latest backend code to the GitHub repository.
2. In Render, create or open the backend Web Service connected to the repository.
3. Set the service root directory to `api`.
4. Configure the build command:

   ```bash
   npm install && npx prisma generate --config prisma7.config.ts && rm -f tsconfig.build.tsbuildinfo && rm -rf dist && npm run build
   ```

5. Configure the start command:

   ```bash
   node dist/main.js
   ```

6. Add the following environment variables in Render:

   | Variable | Value |
   |---|---|
   | `DATABASE_URL` | Neon PostgreSQL connection string |
   | `JWT_SECRET` | A strong private secret used to sign JWTs |

   Keep actual credentials in Render's environment settings. Do not commit secrets to GitHub.

7. Deploy the service and confirm that the API starts successfully.

## 2. Deploy the Frontend

1. In Render, create or open the frontend Static Site connected to the same GitHub repository.
2. Set the root directory to `client`.
3. Configure the build command:

   ```bash
   npm install && node node_modules/vite/bin/vite.js build
   ```

4. Set the publish directory to:

   ```text
   dist
   ```

5. Add the frontend environment variable:

   | Variable | Value |
   |---|---|
   | `VITE_API_URL` | `https://library-management-system-a3do.onrender.com` |

6. Deploy the site. After deployment, open the frontend URL and test the main user flows.

## 3. Database Configuration

The application uses a PostgreSQL database hosted on Neon. The backend connects to it through `DATABASE_URL`.

For local development, place the connection string in `api/.env`. For production, configure it in the Render backend service's environment settings. Never publish the connection string or other secrets.

If the database schema needs to be synchronized during development, run the appropriate Prisma command from the `api` directory using the project's Prisma configuration. Do not run destructive database commands against production without a backup and a clear reason.

## 4. Local Development

### Backend

```bash
cd api
npm install
npx prisma generate --config prisma7.config.ts
npm run start:dev
```

### Frontend

In a separate terminal:

```bash
cd client
npm install
npm run dev
```

For local frontend development, set `VITE_API_URL` to the local NestJS API address, normally `http://localhost:3000`.

## 5. Deployment Issues Resolved

The following issues were encountered and addressed during development and deployment:

- **Prisma database connection errors:** The backend initially attempted to connect using an incorrect or local database address. The connection configuration was updated to use the hosted PostgreSQL database.
- **Prisma migration file error:** A migration was reported as incomplete because its `migration.sql` file was missing. The database setup and Prisma configuration were reviewed to resolve the schema setup issue.
- **Prisma 7 configuration changes:** Prisma commands were run with the project's `prisma7.config.ts` configuration, including client generation.
- **Frontend API fetch failures:** The frontend API URL was configured to point to the deployed backend through `VITE_API_URL`.
- **Production configuration:** Environment variables were configured in the hosting service rather than placing production secrets in source code.

## 6. Live Application

- **Frontend:** https://library-management-system-1-w30v.onrender.com
- **Backend API:** https://library-management-system-a3do.onrender.com

After each deployment, test the catalogue, book details, authentication, borrowing, booking, reviews, and librarian/admin functionality.
