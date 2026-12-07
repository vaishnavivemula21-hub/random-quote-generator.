# Task 4 – Random Quote Generator

A full-stack React application that fetches a random quote from DummyJSON and stores every fetched quote in a MySQL database as history.

## Features
- Fetches a random quote from `https://dummyjson.com/quotes/random`.
- Saves the quote and author in MySQL through an Express API.
- Displays the latest quote in React.
- Displays saved quote history, newest first.

## Requirements
- Node.js 18 or newer (uses the built-in `fetch`).
- MySQL Server and a MySQL client such as MySQL Workbench.

## 1. Create the database
Open MySQL Workbench and run the SQL in `backend/schema.sql`.

## 2. Configure the backend
Open a terminal in the `backend` folder and run:

```bash
npm install
```

Copy `.env.example` to `.env` and update `DB_PASSWORD` with your MySQL password. Keep `.env` private; do not upload it to GitHub.

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

## 3. Start the frontend
Open a second terminal in the `frontend` folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## API endpoints
- `GET /api/quotes/random` – fetches one random quote from DummyJSON, saves it to MySQL, and returns it.
- `GET /api/quotes/history` – returns all saved quotes, newest first.

## Database table
`quotes(id, quote_text, author, created_at)`.

## Troubleshooting
- If the database connection fails, check that MySQL is running and the `.env` credentials/database name are correct.
- If the frontend cannot reach the backend, make sure the backend is running on port 5000.
- If the external quote service is unavailable, try again later; the application displays an error message.
