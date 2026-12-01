# Library Management System

A library catalog application built as an academic project. The repository is organized into a NestJS API (Node.js), Prisma ORM, and PostgreSQL database, with a React + Vite frontend.

## Features and assignment checklist

### Frontend
- Responsive book listing grid with reusable book cards.
- Book detail route at `/books/:id`.
- Genre filtering using genre IDs supplied by the API.
- Debounced live search by title or author.
- Loading, error, and empty-result states.
- Sort control for title or author (A–Z).
- Skeleton-loading book cards while the catalog request is pending.

### Backend (API requirements)
The frontend expects a REST API with the following endpoints. Confirm that each endpoint is implemented in the backend before considering the full application complete.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/genres` | List genres for the filter |
| GET | `/books` | List books; accepts `genreId`, `search`, `page`, and `limit` |
| GET | `/books/:id` | Fetch a book's full details |
| POST | `/auth/register` | Register an account |
| POST | `/auth/login` | Authenticate and return a token |
| POST | `/genres` | Create a genre (librarian) |
| GET | `/genres/:id` | Get one genre |
| PATCH | `/genres/:id` | Update a genre (librarian) |
| DELETE | `/genres/:id` | Delete a genre (librarian) |
| POST | `/books` | Add a book (librarian) |
| PATCH | `/books/:id` | Update a book (librarian) |
| DELETE | `/books/:id` | Delete a book (librarian) |

## Technology stack
- React, Vite, React Router
- NestJS
- Prisma ORM 7
- PostgreSQL
- JavaScript / TypeScript

## Project structure
```text
library-management-system/
├── api/       # NestJS server, Prisma schema, migrations and seed
└── client/    # React/Vite application
```

## Prerequisites
- Node.js (LTS recommended) and npm
- PostgreSQL database (local PostgreSQL or a hosted provider such as Render)

## Setup: Backend

1. Open a terminal in `api/` and install dependencies. If this folder is an existing NestJS project, retain its package.json and install any missing packages:
   ```bash
   npm install
   npm install @prisma/client@7 @prisma/adapter-pg@7 pg dotenv
   npm install -D prisma@7 tsx @types/pg
   ```
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to your database connection string. Keep `.env` private; never commit credentials.
3. Generate the Prisma client:
   ```bash
   npx prisma generate --config prisma7.config.ts
   ```
4. Apply migrations. For a local database in development, use:
   ```bash
   npx prisma migrate dev --config prisma7.config.ts --name init
   ```
   For a hosted database where `migrate dev` cannot run due to permissions, generate a migration SQL file with `prisma migrate diff` and apply it using `prisma migrate deploy`. Follow your project's Prisma 7 configuration and migration instructions.
5. Seed sample data (if the seed script is configured):
   ```bash
   npx prisma db seed
   ```
6. Start the NestJS server (the exact script depends on the existing API package.json; commonly):
   ```bash
   npm run start:dev
   ```
   The default local API URL is `http://localhost:3000`.

### Database environment variable
Example only—replace the placeholders with your own values:
```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require"
```

## Setup: Frontend

1. Open another terminal in `client/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and configure the API base URL:
   ```env
   VITE_API_URL=http://localhost:3000
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Frontend API expectations
- `GET /genres` returns an array of genres with `id` and `name` fields.
- `GET /books?genreId=&search=&page=1&limit=24` returns a book array, or a paginated response containing a `data` array.
- `GET /books/:id` returns the requested book object, optionally including its genre information.
- Search is expected to match book titles and authors on the server.

The client needs the API running and reachable for catalog and detail views. Search is debounced before updating the API query; sorting is applied to the returned books in the browser.


## Data model notes
- A `Book` belongs to a `Genre` through `genreId`, using a relational foreign key.
- User roles are `PATRON` and `LIBRARIAN`.
- The optional `Review` model relates a user to a book; a uniqueness constraint prevents duplicate reviews by the same user for a book.

## Security reminders
- Never commit `api/.env` or `client/.env`.
- Only commit example environment files containing placeholders.
- Do not expose database passwords, JWT secrets, or other tokens in screenshots, issues, or documentation.

## Status
This README describes the target features and local setup. Run the backend and frontend, test each feature and endpoint, and update this checklist to reflect what is verified in the working application before submitting.

## State Layer, Authentication, and Space Booking

The frontend includes these assignment files and features:

- `client/src/context/ReadingListContext.jsx`: reducer actions `ADD_BOOK`, `REMOVE_BOOK`, and `CLEAR_LIST`; reading-list persistence in browser `localStorage`.
- `client/src/App.jsx`: routes wrapped in `ReadingListProvider`.
- `client/src/pages/LoginPage.jsx` and `RegisterPage.jsx`: controlled forms posting to `/auth/login` and `/auth/register`; JWT stored as `authToken`.
- `client/src/components/ProtectedRoute.jsx`: redirects users without a saved token to `/login`.
- `client/src/pages/SpaceBookingPage.jsx`: controlled space/date/start/end inputs and POST booking request.
- `client/src/components/Navbar.jsx`: displays reading-list count from context.
- Guest reading list is merged locally into the account-scoped reading list after login (based on JWT claims when available).

### Additional frontend endpoints expected

- `POST /auth/login` returns a JWT as `access_token`, `accessToken`, or `token`.
- `POST /auth/register` accepts `{ name, email, password }` and may return a JWT.
- `POST /bookings` accepts `{ space, date, startTime, endTime }` and requires `Authorization: Bearer <JWT>`.

**Note:** Space booking endpoint/payload and space names are frontend assumptions because the assignment specification does not define backend booking routes or space identifiers. Align these with your API if its contract differs.


## Borrow requests, fines, and bookings

### API routes
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/borrow-requests` | Signed-in patron | Submits `bookIds` from the reading list; one request per book; default due date 14 days |
| GET | `/borrow-requests/mine` | Signed-in patron | View own requests |
| GET | `/borrow-requests` | Librarian | Admin list of borrowing requests |
| PATCH | `/borrow-requests/:id` | Librarian | Status changes; `RETURNED` calculates a late fee |
| POST | `/bookings` | Signed-in user | Create booking; overlap check for same space/date |
| GET | `/bookings/mine` | Signed-in user | View own bookings |
| GET | `/bookings` | Librarian | Admin booking list |

Borrow-request body: `{ "bookIds": ["book-uuid"] }`; optional `dueDate` ISO date-time. The schema includes `passwordHash` (used by authentication) and `Book.totalCopies` (book inventory). The default loan period is 14 days. The default late fee is 50 currency units per day; partial days are rounded up. Update `FINE_RATE_PER_DAY` in the service if your lecturer specified a different amount.

Booking body example: `{ "space": "Silent Study Room", "date": "2026-12-05", "startTime": "10:00", "endTime": "11:00" }`. Space names are stored and created as needed.

### Fine calculator test
This repository's existing test setup is Vitest, so the fine-calculator unit tests use Vitest syntax. Run: `cd api && npx vitest run src/borrow-requests/fine-calculator.spec.ts`.

### Admin UI (stretch)
Librarian links appear in the navbar for decoded JWT role `LIBRARIAN`. Pages: `/admin/borrow-requests` (approve/reject/mark borrowed/returned) and `/admin/bookings` (view reservations). API guards remain the authority for access.


### Apply the transactional-core migration
After updating the schema and generating the Prisma client, apply the new migration. For a hosted database, use `npm run db:migrate:deploy` from `api/` (not `migrate dev` against Render). For a local development database, use `npm run db:migrate:dev`. **Back up your database before applying migrations.**

Borrow-request submission is protected at `/borrow` and uses the books in the persisted reading list. The reading list remains viewable without login, but the submission page requires a saved JWT.
