Framework:
- Next.js 16
- React
- TypeScript

Styling:
- TailwindCSS

Components:
- shadcn/ui

Icons:
- Lucide

# State

- React hooks only.
- Prefer local component state.
- Lift state only when necessary.
- No Redux.
- No Zustand.
- No MobX.
- No global state libraries.
- No React Context unless it removes significant prop drilling.

# Data Fetching

- Do not introduce React Query.
- Do not introduce SWR.
- Use async repository methods directly.