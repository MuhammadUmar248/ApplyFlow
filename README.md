# ApplyFlow — Job Application Tracker

A React job application tracker for managing internship and job applications. Built with skills aligned for frontend developer portfolios: React Hooks, Context API, Local Storage, React Router, and Tailwind CSS.

## Features

- **Dashboard** — Stats, pipeline breakdown, and recently updated applications
- **CRUD** — Add, edit, and delete job applications with form validation
- **Kanban board** — Drag-and-drop status updates (Wishlist → Applied → Interview → Offer → Rejected)
- **List view** — Search, filter by status, and sort applications
- **Persistence** — Data saved automatically in Local Storage
- **Export / Import** — Backup and restore applications as JSON
- **Responsive UI** — Mobile-friendly layout with Tailwind CSS

## Tech Stack

- React 19 (JavaScript)
- Vite
- React Router
- Context API + useReducer
- Tailwind CSS v4
- Local Storage

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project on [vercel.com](https://vercel.com)
3. Framework preset: **Vite**
4. Deploy — no environment variables required

## Project Structure

```
src/
  context/JobContext.jsx   # Global state (Context API)
  components/              # Reusable UI components
  pages/                   # Dashboard & Applications routes
  utils/                   # Constants, storage, helpers
```

## Author

Umar Shafeeq — Frontend Developer
