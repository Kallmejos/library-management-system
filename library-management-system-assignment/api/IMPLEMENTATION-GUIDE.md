# Backend implementation guide

This bundle includes the requested NestJS backend modules and a Postman collection.

## Important schema change

The Prisma schema adds `User.passwordHash` and `Book.totalCopies`, and makes `Book.isbn` required. Existing databases must be migrated before starting the API:

```bash
cd api
cp .env.example .env
# Set DATABASE_URL and a strong JWT_SECRET in .env
npm install
npx prisma generate
npx prisma migrate dev --name add_auth_and_book_copies
npx prisma db seed
npm run start:dev
```

For a brand-new database, use `npx prisma migrate dev --name init` instead.

If you already have rows in the database, review the migration before applying it: adding a required `passwordHash` to existing users and changing nullable ISBN values to required may require a data backfill. Do not apply a destructive migration to important data without a backup.

## Roles

Registration intentionally creates `PATRON` accounts only. This prevents a public caller from assigning themselves the `LIBRARIAN` role. To test librarian-only book mutations, promote a trusted account through a controlled database/admin process:

```sql
UPDATE "User" SET role = 'LIBRARIAN' WHERE email = 'librarian@example.com';
```

Log in again after changing a role to obtain a fresh token. The JWT strategy reloads the account and role from the database on each authenticated request.

## Endpoints

- `POST /auth/register`
- `POST /auth/login` (limited to 5 requests per minute)
- `GET /users/profile` (authenticated)
- `POST /genres`, `GET /genres`, `GET /genres/:id`, `PATCH /genres/:id`, `DELETE /genres/:id`
- `GET /books?genreId=&search=&page=&limit=`
- `GET /books/:id`
- `POST /books`, `PATCH /books/:id`, `DELETE /books/:id` (LIBRARIAN only)

Genre CRUD is open in this implementation because the requirement only explicitly restricts book mutations. If your lecturer expects librarian-only genre mutations too, add the same JWT and role guards to those routes.

## Postman

Import `docs/postman_collection.json` into Postman. Set `baseUrl`, and set `token` to the `accessToken` returned by login. Replace the sample genre and book IDs with actual UUIDs returned by your API.

## Configuration notes

`main.ts` enables CORS and a global `ValidationPipe` with `whitelist: true` and `transform: true`. Never commit `.env`; use `.env.example` as the template.
