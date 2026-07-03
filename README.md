# Frontend Setup

This frontend is a React + Vite app using Mantine components.

## Prerequisites

- Node.js 18+
- pnpm installed

## Install dependencies

From the repository root:

```bash
cd frontend
pnpm install
```

## Run the frontend

From the repository root:

```bash
cd frontend
pnpm dev
```

The app runs at:

- http://localhost:5173

## Run with backend

The frontend calls the backend API at `http://localhost:3000`.

Start backend (from repo root) in one terminal:

```bash
pnpm start:dev
```

Start frontend (from repo root) in another terminal:

```bash
cd frontend
pnpm dev
```

## Useful routes

- `/` Home page
- `/welcome/:userId` Personalized delivery page

Example:

- http://localhost:5173/welcome/ff535484-6880-4653-b06e-89983ecf4ed5

## Build frontend

```bash
cd frontend
pnpm build
```

## Notes

- If you run `pnpm dev` from the repository root, it will fail because the root package does not have a `dev` script.
- Always run frontend commands from the `frontend/` directory.
