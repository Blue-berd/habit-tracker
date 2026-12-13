# Ritual — Habit Tracker

A full-stack habit tracker built with Express, EJS, and SQLite. Create habits
and edit any day in a rolling seven-day view: done, not done, or no entry.
Changes are stored in SQLite.

## Run locally

Requires Node.js 24.

```sh
npm install
npm start
```

Open `http://localhost:3000`. SQLite creates `data/habits.sqlite` automatically.
Use `npm run dev` to restart on source changes.

## Vercel preview

The `development` branch is intended for Vercel Preview deployments. The hosted
SQLite database is written under `/tmp`, which Vercel may clear between function
instances or deployments. Use the preview to demonstrate the interface; do not
rely on it to preserve habit data.

## Project layout

```text
src/
  controllers/  Form validation and page responses
  models/       SQLite schema and habit queries
  routes/       Express routes
  views/        EJS weekly tracker and add-habit dialog
  public/css/   Responsive styling
  public/js/    Modal interactions
data/           SQLite database created at runtime
```

Each day cell cycles `none → done → not done → none`, including the previous six
days. Removing a habit also removes its history through the database foreign
key.
