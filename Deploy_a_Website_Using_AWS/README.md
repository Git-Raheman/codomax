# Simple Sheet App

A minimal spreadsheet-style web application that lets you edit rows in the browser and save them to a MySQL database.

## Features

- Editable 3-column table (`Name`, `Email`, `Notes`)
- **+ Add Row** button to add new rows
- **Save** button to persist all rows to MySQL
- Automatically loads saved rows on page load

## Project Files

- `index.html` — Frontend UI and fetch calls to `/api/rows`
- `server.js` — Express server and MySQL connection (`sheet_rows` table)
- `.env` — Environment variables for server port and MySQL configuration
- `.env.example` — Example environment configuration
- `package.json` — Node.js dependencies (`express`, `mysql2`, `dotenv`)

## Setup

1. Create the MySQL database (default name: `simple_sheet`):
   ```sql
   CREATE DATABASE simple_sheet;
   ```

2. Update `.env` with your MySQL credentials:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=simple_sheet
   ```

3. Install dependencies and start the server:
   ```powershell
   npm install
   npm start
   ```

4. Open `https://server_ip:3000` in your browser.
