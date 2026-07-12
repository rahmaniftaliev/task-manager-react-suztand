# Task Manager

## Overview
A simple task-manager web app built with React 19, TypeScript, Vite, Zustand (state management), and Tailwind CSS. Users can add tasks, mark them done, delete them, filter by All/Active/Completed, and toggle dark mode.

## Stack
- React + TypeScript, bundled with Vite
- Zustand stores in `src/store/` (`useTaskStore`, `useUserStore`, `useThemeStore`) — in-memory only, no persistence/backend yet
- Tailwind CSS v4 (via `@tailwindcss/vite`) for styling, layered on top of the original CSS custom properties in `src/index.css`
- Reusable UI primitives in `src/components/` (`Button`, `Input`, `Modal`, `NavBAr`, `SideBar`, `Layout`) plus feature components (`TaskForm`, `TaskList`)

## Running the app
- Dev server: `npm run dev` (bound to `0.0.0.0:5000`, `allowedHosts: true` in `vite.config.ts` for the Replit proxy/iframe preview)
- The "Start application" workflow runs this automatically
- Build: `npm run build` · Lint: `npm run lint`

## Notes
- All data (tasks, users) lives only in memory (Zustand) and resets on page reload — no backend or database is wired up yet.
- A "Guest" user is auto-created on first load so tasks have a `userId`.
