# LearnTrack AI — Module 2: User Dashboard

Frontend scaffold implementing **Module 2 (User Dashboard)** on the approved
stack: React.js, JavaScript (ES6+), Zustand, Tailwind CSS, Recharts.

There was no existing LearnTrack AI codebase to build into, so this scaffold
also includes the minimum needed for the Dashboard to run end-to-end:
a placeholder auth store/login (standing in for Module 1) and a central
route registry with placeholder pages for Modules 3–6. Everything
module-2-specific is isolated so those placeholders can be deleted and
replaced without touching Dashboard code.

## Run it

```bash
npm install
npm run dev
```

## Where things live

```
src/
├── lib/routes.js               # single source of truth for all app routes
├── store/
│   ├── useAuthStore.js         # MODULE 1 PLACEHOLDER — replace internals only
│   └── useDashboardStore.js    # Module 2's async state (loading/success/error)
├── services/
│   └── dashboardService.js     # the ONE seam between UI and backend/mock data
├── mocks/
│   └── dashboardMock.js        # isolated mock data, shaped to the integration contract
├── components/
│   ├── layout/                 # Sidebar, Header, AppLayout (shared shell)
│   ├── common/                 # Card, Skeleton, EmptyState, ErrorState
│   └── dashboard/               # DashboardStats, TodaysSchedule, RecentQuizResults,
│                                #   LearningProgress, PerformanceOverview,
│                                #   RecommendationPreview, QuickNavigation
└── pages/
    ├── Dashboard.jsx           # Module 2 entry point
    ├── LoginPage.jsx           # Module 1 placeholder
    └── ComingSoonPage.jsx      # placeholder for Modules 3/4/5/6 routes
```

## Connecting real modules later

Everything the Dashboard renders comes from **one function**:
`getDashboardData()` in `src/services/dashboardService.js`. It currently
resolves from the mock layer. To connect real backends:

1. Replace the body of `getDashboardData()` with real API calls to each
   module (Learning Management, Quiz, Analytics, Profile) and compose them
   into the same return shape — documented at the top of that file and
   mirrored exactly in `dashboardMock.js`.
2. Delete nothing in `components/dashboard/` — every component only reads
   from that shape, so no UI changes are required.
3. Replace `useAuthStore`'s internals with real JWT-backed login once
   Module 1 exists. The `{ user, isAuthenticated, isLoading, login, logout }`
   shape is what the rest of the app depends on — keep it stable.
4. Delete `ComingSoonPage` routes one at a time as Modules 3–6 ship real
   pages, swapping in their real route elements in `src/App.jsx`.

## Design tokens

Defined in `tailwind.config.js` under `theme.extend.colors`:
- `brand` (indigo) — primary actions, active navigation
- `focus` (teal) — progress/completion signals
- `spark` (amber) — reserved exclusively for the AI Recommendation card
- `surface` / `ink` — backgrounds and text

## States covered

Every data-driven section (Today's Schedule, Recent Quiz Results,
Performance Overview, Learning Progress, AI Recommendation) independently
handles loading (skeletons), success, empty (contextual copy), and error
(retry) states, so one failed data source never blanks the whole page.
