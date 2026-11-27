# Library Management System frontend

This client implements the rubric items requested: BrowserRouter, `/` and `/books/:id` routes, HomePage with shared search/genre state, BookGrid API fetching with loading/error/empty states, BookCard keyed by book id, debounced SearchBar, and BookDetail using `useParams`.

## Run locally

1. Install Node.js if not installed.
2. From this `client` directory, run `npm install`.
3. Copy `.env.example` to `.env` and set `VITE_API_URL` to your backend base URL (for local NestJS, `http://localhost:3000`).
4. Run `npm run dev` and open the Vite URL shown in the terminal.

## API shape expectation
`GET /books` accepts `genreId`, `search`, `page`, and `limit`; the API may return either a raw array or `{ data: [...], meta: {...} }`. `GET /genres` should return an array. The genre selector currently uses the four seed genre labels from the assignment.

If the backend uses genre UUIDs rather than names for filtering, change the selector values to the corresponding IDs or extend the backend to accept genre names.
