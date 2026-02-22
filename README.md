# Smarter Tasks

A project management web app built with React, TypeScript, and Vite. Organise work into projects, manage tasks across Kanban columns, add team members, and track progress — all backed by the [Smarter Tasks REST API](https://wd301-api.pupilfirst.school/).

---

## Features

- **Authentication** — Sign up (creates an Organisation) and sign in with email/password. JWT token stored in `localStorage`.
- **Projects** — List, create, and delete projects. Each project has its own Kanban board.
- **Kanban board** — Tasks grouped into `Pending`, `In Progress`, and `Done` columns with drag-and-drop reordering (react-beautiful-dnd).
- **Tasks** — Create, update, and delete tasks. Assign a due date and a team member as assignee.
- **Comments** — Add comments to any task.
- **Members** — Invite and remove team members from the organisation.
- **Profile** — View and update display name and password via `GET/PATCH /users/{id}`.
- **Dark mode** — Toggle between light and dark themes (persisted in component state).
- **Internationalisation** — English and Spanish supported via i18next (`/src/locale/`).
- **PWA** — Installable as a Progressive Web App (via `vite-plugin-pwa`).
- **Error monitoring** — Sentry integration for production error tracking.

---

## Tech Stack

| Layer | Library |
|---|---|
| UI framework | React 18 + TypeScript |
| Build tool | Vite 4 |
| Routing | React Router DOM v6 |
| State management | React Context + `useReducer` |
| Forms | React Hook Form |
| UI components | Headless UI + Heroicons |
| Styling | Tailwind CSS |
| Drag and drop | react-beautiful-dnd |
| i18n | i18next + react-i18next |
| Error monitoring | Sentry |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm

### Installation

```bash
git clone <repo-url>
cd smarter-tasks
npm install
```

### Environment variables

Create a `.env` file in the project root (copy from `.env.example` if present):

```env
VITE_API_ENDPOINT=https://wd301-api.pupilfirst.school
```

> All `VITE_` prefixed variables are injected at build time by Vite and are safe to commit as long as they contain no secrets.

### Running locally

```bash
npm run dev
```

The app is served at `http://localhost:5173`.

### Production build

```bash
npm run build
```

Output is written to the `build/` directory.

---

## Project Structure

```
src/
├── assets/             # Static images
├── components/         # Shared components (ErrorBoundary)
├── config/             # App-wide constants (API_ENDPOINT)
├── context/            # React Context providers and reducers
│   ├── comment/
│   ├── members/
│   ├── projects/
│   ├── task/
│   ├── theme.tsx       # Dark mode context
│   └── translate.tsx   # i18n context wrapper
├── hooks/              # Custom hooks (useLocalStorage)
├── i18n.ts             # i18next configuration
├── layouts/
│   └── account/        # App shell with Appbar
├── locale/
│   ├── en.json
│   └── es.json
├── pages/
│   ├── dashboard/
│   ├── logout/
│   ├── members/        # Member list, add/delete member
│   ├── profile/        # View and edit user profile
│   ├── project_details/# Kanban board with drag-and-drop
│   ├── projects/       # Project list, new/delete project
│   ├── signin/
│   ├── signup/
│   └── tasks/          # New task, task details, comments
└── routes/             # React Router config and ProtectedRoute
```

---

## Routes

| Path | Access | Description |
|---|---|---|
| `/` | Public | Redirects to `/account/projects` |
| `/signin` | Public | Email + password sign in |
| `/signup` | Public | Create organisation + admin account |
| `/logout` | Public | Clears token and redirects to `/signin` |
| `/account/projects` | Protected | Project list |
| `/account/projects/:projectID` | Protected | Kanban board for a project |
| `/account/projects/:projectID/tasks/new` | Protected | Create a new task |
| `/account/projects/:projectID/tasks/:taskID` | Protected | Task details and comments |
| `/account/members` | Protected | Team member list |
| `/account/profile` | Protected | Edit name and password |

---

## API Reference

Base URL: `https://wd301-api.pupilfirst.school`

All protected endpoints require an `Authorization: Bearer <token>` header. The token is returned on sign-in and sign-up.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/organisations` | Create organisation (sign up) |
| `POST` | `/users/sign_in` | Sign in |
| `GET` | `/users` | List all members |
| `GET` | `/users/:id` | Get user profile |
| `PATCH` | `/users/:id` | Update user |
| `DELETE` | `/users/:id` | Delete user |
| `GET` | `/projects` | List projects |
| `POST` | `/projects` | Create project |
| `GET` | `/projects/:id` | Get project |
| `PATCH` | `/projects/:id` | Update project |
| `GET` | `/projects/:id/tasks` | List tasks |
| `POST` | `/projects/:id/tasks` | Create task |
| `PATCH` | `/projects/:id/tasks/:id` | Update task |
| `DELETE` | `/projects/:id/tasks/:id` | Delete task |
| `GET` | `/projects/:id/tasks/:id/comments` | List comments |
| `POST` | `/projects/:id/tasks/:id/comments` | Add comment |

Full interactive docs: [https://wd301-api.pupilfirst.school](https://wd301-api.pupilfirst.school)

---

## Internationalisation

Translation files live in `src/locale/`. To add a new language:

1. Create `src/locale/<lang>.json` with the same keys as `en.json`.
2. Add the language to the i18next config in `src/i18n.ts`.
3. The language toggle in the Appbar will pick it up automatically.

---

## Deployment

The project includes a `public/_redirects` file for Netlify SPA routing. For other hosts, configure a catch-all redirect to `index.html`.

```
/*  /index.html  200
```
