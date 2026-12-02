# Book Haven -- Library Management System

## 1. Project Overview

Book Haven is a web-based Library Management System designed to simplify
library operations and improve the experience of both library users and
librarians.

The system allows patrons to browse books, search the catalogue, filter
books by genre, maintain a reading list, submit borrow requests, and
book study spaces. Librarians can manage books and oversee library
activities through administrative features.

The application also includes **Book Reviews and Star Ratings** as its
advanced feature, allowing users to share feedback and rate books.

## 2. Live Application

-   **Frontend:** https://library-management-system-1-w30v.onrender.com
-   **Backend API:** https://library-management-system-a3do.onrender.com

## 3. Main Features

### Patron Features

-   User registration and login.
-   Browse the library catalogue.
-   Search for books by title or author.
-   Filter books by genre.
-   View individual book details.
-   Add books to a reading list.
-   Submit and track book borrow requests.
-   Book available study spaces.
-   Submit book reviews and star ratings.

### Librarian and Administrative Features

-   Secure librarian access.
-   Add new books to the catalogue.
-   Edit existing book information.
-   Delete books from the catalogue.
-   Manage library records and administrative activities.
-   Access protected administrative pages.

### Advanced Feature: Book Reviews and Star Ratings

The system allows users to submit reviews and give books star ratings.
This helps other patrons make informed reading choices and encourages
interaction within the library community.

## 4. Technology Stack

  Component              Technology
  ---------------------- --------------
  Frontend               React
  Build Tool             Vite
  Backend                NestJS
  Programming Language   TypeScript
  Database               PostgreSQL
  ORM                    Prisma
  Authentication         JWT
  Password Security      bcrypt
  Frontend Routing       React Router
  Deployment             Render
  Database Hosting       Neon

## 5. Project Structure

``` text
library-management-system/
├── api/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── src/
│       ├── auth/
│       ├── books/
│       ├── genres/
│       ├── bookings/
│       ├── borrow-requests/
│       ├── reviews/
│       └── prisma/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── App.jsx
├── docs/
│   └── screenshots/
└── README.md
```

## 6. Installation and Setup

### Prerequisites

Ensure you have the following installed:

-   Node.js
-   npm
-   PostgreSQL database access
-   Git

### Step 1: Clone the Repository

``` bash
git clone https://github.com/Kallmejos/library-management-system.git
cd library-management-system
```

### Step 2: Set Up the Backend

``` bash
cd api
npm install
```

Create a `.env` file inside the `api` directory and configure:

``` env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secret_key"
```

Generate the Prisma Client:

``` bash
npx prisma generate --config prisma7.config.ts
```

If setting up a fresh development database, synchronize the schema:

``` bash
npx prisma db push --config prisma7.config.ts
```

Start the backend development server:

``` bash
npm run start:dev
```

### Step 3: Set Up the Frontend

Open another terminal:

``` bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

``` env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

``` bash
npm run dev
```

The frontend and backend should now be running locally.

## 7. Environment Variables

The application requires environment variables for database
connectivity, authentication, and communication between the frontend and
backend.

  Variable         Location        Purpose
  ---------------- --------------- -----------------------
  `DATABASE_URL`   `api/.env`      PostgreSQL connection
  `JWT_SECRET`     `api/.env`      JWT authentication
  `VITE_API_URL`   `client/.env`   Backend API address

**Important:** Never upload actual passwords, database connection
strings, or secret keys to GitHub.

## 8. Database and Seed Data

The application uses PostgreSQL for persistent storage and Prisma ORM
for database operations.

The database contains records for users, books, genres, reviews, borrow
requests, and study-space bookings.

The Prisma seed file provides sample genres and books for initial
development and testing.

## 9. Authentication and Security

The system implements:

-   User authentication using JSON Web Tokens (JWT).
-   Password hashing using bcrypt.
-   Role-based access control.
-   Protected administrative routes.
-   Separate patron and librarian permissions.

These measures help protect user accounts and restrict administrative
operations to authorized users.

## 10. Screenshots

The following screenshots demonstrate the main features of Book Haven.
The image files are stored in `docs/screenshots/`.

### Homepage

![Homepage](docs/screenshots/homepage.png)

### Book Details

![Book Details](docs/screenshots/book-details.png)

### Reviews and Star Ratings

![Reviews](docs/screenshots/reviews.png)

### Study-Space Booking

![Booking](docs/screenshots/booking.png)

### Librarian Dashboard

![Admin Dashboard](docs/screenshots/admin-dashboard.png)

## 11. Deployment

The application is deployed using Render.

-   The React frontend is hosted as a Render Static Site.
-   The NestJS backend is hosted as a Render Web Service.
-   PostgreSQL is hosted using Neon.

The live application links are provided in Section 2.

## 12. Repository

GitHub Repository:
https://github.com/Kallmejos/library-management-system

------------------------------------------------------------------------

**Project:** Book Haven -- Library Management System\
**Developer:** Abraham Josiah Joseph\
**Institution:** University of Nairobi
