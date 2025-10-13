# CollabCanvas — PR1 Setup

This app is a Vite + React project configured with Tailwind CSS, Vitest, and Firebase SDK per the MVP PRD.

## Getting Started

1) Install dependencies
```bash
npm install
```

2) Create `.env.local` in the project root with Firebase creds
```bash
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_DATABASE_URL=your_database_url
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

3) Run the dev server
```bash
npm run dev
```

4) Run tests
```bash
npm run test
```

## Tech in this PR
- React + Vite
- Tailwind CSS (configured via `tailwind.config.js`, `postcss.config.js`, and `src/index.css`)
- Vitest + Testing Library basics
- Firebase SDK initialized in `src/services/firebase.js`

