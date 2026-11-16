# Library Management System

NestJS + Prisma 7 + PostgreSQL backend for a library catalog, with genre/book CRUD, filtering, pagination, JWT authentication, bcrypt password hashing, and librarian role authorization.

## Requirements

- Node.js 20+
- npm
- PostgreSQL
- A configured `DATABASE_URL` and `JWT_SECRET`

## Setup

```bash
cd api
cp .env.example .env
# Edit .env with your PostgreSQL URL and a long random JWT_SECRET
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run start:dev
```

The API listens on `http://localhost:3000` by default. For an existing database, inspect the migration and backfill existing user passwords/ISBNs before applying the schema changes; see `api/IMPLEMENTATION-GUIDE.md`.

## API overview

- Authentication: `POST /auth/register`, `POST /auth/login`
- Profile: `GET /users/profile`
- Genres: full CRUD at `/genres`
- Books: `GET /books` supports `genreId`, `search` (title/author), `page`, and `limit`; `GET /books/:id`
- Librarian-only book mutations: `POST /books`, `PATCH /books/:id`, `DELETE /books/:id`

Import `api/docs/postman_collection.json` into Postman to exercise every endpoint.

## Security

- Passwords are stored as bcrypt hashes, never plaintext.
- New registrations receive the `PATRON` role; promote trusted staff accounts through a controlled admin/database process.
- Set a strong private `JWT_SECRET`.
- Never commit `api/.env` or database credentials.
