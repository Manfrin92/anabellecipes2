src/
│
├── app/            # App Router pages and layouts
├── components/     # Reusable UI components
├── features/       # Feature-specific UI and logic
├── hooks/          # Shared React hooks
├── lib/            # Shared utilities and infrastructure
├── models/         # Domain models
├── repositories/   # Repository interfaces and implementations
├── services/       # Business logic
├── mocks/          # Mock datasets
└── types/          # Shared TypeScript types


### UI flow

Page
   ↓
Feature
   ↓
Components

### Data flow

Feature
   ↓
Service
   ↓
Repository Interface
   ↓
Mock Repository
