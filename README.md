# Project 10: My Task Manager

A Next.js 16 + React 19 + Tailwind CSS v4 task manager built for ISM 3232 Module 10.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

## Implementation notes

- Uses the App Router in `src/app`.
- `TaskBoard` is the client component that owns all task state.
- Tasks persist using `localStorage`.
- Includes add, delete, toggle, filter, stats, and clear completed features.

## AI usage log

- Used GitHub Copilot to scaffold the new project and create the components.
- Created a full client-side task manager with persistence and filter state.
