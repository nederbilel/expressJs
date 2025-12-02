# Working Hours Express App

An Express.js web application with three pages (Home, Our Services, Contact Us), protected by a custom middleware that only allows access during working hours (Monday–Friday, 09:00–17:00). Uses EJS templates and pure CSS.

## Features
- Routes: `/`, `/services`, `/contact`
- Navbar present on every page
- Custom middleware for working hours (Mon–Fri, 9–17)
- EJS views with a shared layout and navbar partial
- Static CSS in `public/css/styles.css`

## Getting Started

### Install
```powershell
npm install
```

### Run
```powershell
npm start
```
Then open `http://localhost:3000`.

### Dev (auto-restart)
```powershell
npm run dev
```

## Project Structure
- `server.js`: App entry, view engine, static files, middleware, and routes
- `src/middleware/workHours.js`: Working hours middleware
- `src/routes/index.js`: Page routes
- `src/views/`: EJS templates and partials
- `public/css/styles.css`: Pure CSS styling

## Notes
- Access outside Mon–Fri 09:00–17:00 renders a friendly "Closed" page with a 403 status.
