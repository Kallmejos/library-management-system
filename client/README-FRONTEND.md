# Library Management System — Frontend

React + Vite client for the Library Management System. It uses React Router for navigation and fetches catalog data from the NestJS API.

## Frontend assignment checklist

- [x] Responsive book listing grid with reusable `BookCard` components.
- [x] Book detail page at `/books/:id`.
- [x] Genre filter (loads genre IDs and labels from `GET /genres`).
- [x] Debounced live search input (search API supports title or author).
- [x] Loading, error, and empty-result states.
- [ ] Stretch: sort by title or author.
- [ ] Stretch: skeleton loading placeholders.

> Checklist reflects the code currently packaged; stretch items are not yet implemented in this version.


## Run the client

1. Install Node.js and npm.
2. From this `client` folder run:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and set the API URL:
   ```env
   VITE_API_URL=http://localhost:3000
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open the Vite URL shown in your terminal (normally `http://localhost:5173`).

## API requirements
- `GET /genres` should return an array of `{ id, name }` genre objects.
- `GET /books` accepts `genreId`, `search`, `page`, and `limit`. It may return a raw array or `{ data: [...] }`.
- `GET /books/:id` returns the selected book details.
- Search should match book title and/or author.

Ensure the API is running and the response shape matches these expectations.

## Stretch features
- Sort the displayed books alphabetically by title or author.
- Skeleton placeholder cards are displayed while the catalog is loading.
