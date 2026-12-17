# PlantPal — Completion Plan

> **Update:** login and accounts were removed on purpose. The app opens straight on the dashboard and stores everything in the browser. Anything below about sign-up, passwords or Firebase Auth no longer applies unless accounts come back.

Goal: finish **PlantPal: Home Plant Care Reminder System** so it fully delivers what the project presentation promises, and is ready to demo.

---

## 1. Where the project stands today

### What the presentation promises ("How the project works")

| # | Promised flow | Status in code |
|---|---|---|
| 1 | User registers and logs into the system | ⚠️ UI exists, but login accepts **any** email/password; Google button does nothing |
| 2 | User creates a plant profile with care details | ✅ `PlantForm` (name, type, water/fertilize interval, notes). ❌ No editing |
| 3 | System generates automatic schedules based on intervals | ⚠️ `utils/schedule.js` works, but has a drift bug (see §2) |
| 4 | Reminder system notifies users of due tasks | ⚠️ Only a 5‑second in-page toast on the Dashboard. No browser notifications |
| 5 | Users log completed tasks, updating future schedules | ✅ "Watered Now" / "Fertilized Now" + history on details page. ❌ No undo |
| 6 | Dashboard shows **upcoming, ongoing, and overdue** tasks | ❌ Only a "Total plants" + "Overdue count". No task list grouped by status |

### What already exists
- React 19 + Vite 7 + React Router 7 + date-fns
- Pages: `Login` (landing + auth card), `Dashboard`, `PlantDetails`
- Components: `Header`, `PlantCard`, `PlantForm`, `ProtectedRoute`, `ReminderNotification`
- State: `AuthContext` and `PlantContext` (reducer, saved to `localStorage`)
- Assets: leaf logo, sprout, water, fertilizer, Google icons

---

## 2. Known problems to fix first

1. **App does not start.** `index.html` loads `/src/main.jsx` but there is no `src/` folder. All source files sit at the project root.
2. **Fake authentication.** Any credentials log in; passwords are never checked; "Continue with Google" is a dead button.
3. **Data is not per-user.** Plants are stored under one global key `plantpal.state`, so every account sees the same plants.
4. **Schedule drift bug.** In `computeNextSchedule`, if a task was never logged, the base date is `new Date()`. Each time *any* task is logged, the un-logged task's due date moves forward again, so it never becomes overdue. Fix: store `createdAt` on the plant and use it as the base.
5. **No input validation.** Intervals can be 0, negative, or empty.
6. **Overdue status is stale.** `overdueCount` is only computed on render, so it does not update while the page stays open.
7. **Cleanup.**
   - Unused imports (`addDays`, `isBefore` in `PlantContext.jsx`)
   - `Landing.css` exists with no `Landing.jsx`
   - Duplicate style sources (`styles.css`, `styles/*`, `index.css`, `App.css`)
   - Default Vite `README.md`, page title `plantpal-finaldesign`, missing `/vite.svg` favicon

---

## 3. Key decision: backend or not?

| Option | Pros | Cons |
|---|---|---|
| **A. Keep localStorage only** | Fastest; no server; fine for a class demo | Data is stuck on one browser; "registration" is simulated |
| **B. Firebase (Auth + Firestore)** *(recommended)* | Real sign-up/login, working Google sign-in, data synced per user, free tier | Needs a Firebase project and a bit of setup |
| C. Supabase | Like Firebase, but on SQL/Postgres | Similar setup cost |

**Suggested path:** finish everything on localStorage first (Phases 0–3), so you always have a working demo. Then swap in Firebase (Phase 4) if time allows. Keep all data access inside `PlantContext` / `AuthContext` so the swap touches only those two files.

---

## 4. Phased plan

### Phase 0: Make it run (½ day)
- [x] Create `src/` and move `main.jsx`, `App.jsx`, `App.css`, `index.css`, `styles.css`, `styles/`, `components/`, `pages/`, `state/`, `utils/`, and `assets/` into it.
- [x] Add `public/` with a favicon (reuse `leaf-logo.svg`) and update `index.html` (title "PlantPal", favicon path).
- [ ] `npm install` → `npm run dev` → confirm the login page, dashboard, and details page all load. (build and UI tests pass; still needs a manual look in a real browser)
- [x] `npm run lint` and fix the errors.
- [ ] Commit: "Restructure into src/ so the app runs".

**Done when:** `npm run dev` and `npm run build` both succeed.

### Phase 1: Fix core logic (1 day)
- [x] **Schedule fix:** add `createdAt` in `ADD_PLANT`; use it as the base in `computeNextSchedule` when there's no log. Migrate old saved plants (if `createdAt` is missing, set it on load).
- [x] **Per-user data:** key storage by user (e.g. `plantpal.state.<email>`); reload plants when the user changes; clear them on logout.
- [x] **Simulated registration (localStorage mode):** keep a `plantpal_users` list; Sign up rejects duplicate emails; Log in checks the password (hash it with `crypto.subtle.digest('SHA-256')`, never store it in plain text); show clear errors.
- [x] Hide or disable the Google button until Phase 4 (or label it "Coming soon").
- [x] **Validation:** name is required; intervals must be whole numbers from 1 to 365; show messages next to the fields.
- [x] **Live clock:** add a `now` value in `PlantContext` that refreshes every minute so overdue states update by themselves.
- [x] Unit-test `schedule.js` (add Vitest): new plant, after watering, after fertilizing, overdue detection.

**Done when:** two different accounts see different plants, wrong passwords are rejected, and a never-fertilized plant eventually becomes overdue.

### Phase 2: Complete the promised features (2–3 days)
- [x] **Edit plant:** `UPDATE_PLANT` action; reuse `PlantForm` in edit mode on the details page; recompute the schedule after saving.
- [x] **Task model:** a helper `getTasks(plants, now)` that returns `{ plantId, plantName, task: 'water'|'fertilize', dueDate, status }`, where status is:
  - `overdue`: due date is before today
  - `due` (the slides' "ongoing"): due today
  - `upcoming`: due within the next 7 days
- [x] **Dashboard rework:**
  - Stat tiles: Total plants · Due today · Overdue · Upcoming (7 days)
  - A **Tasks** section with three tabs or columns: *Overdue / Due today / Upcoming*, each row with a "Done" button that logs the task
  - Move "Add a Plant" into a modal or a collapsible section so the task list comes first
  - Search/filter for plants by name or type
- [x] **Reminders:**
  - Ask for browser Notification permission (with a button, not on page load)
  - While the app is open, check every minute and send one notification per task when it becomes due (remember what was already sent in localStorage to avoid repeats)
  - Keep the in-app toast and add a **bell icon in the Header** with the overdue count
- [x] **Better logging:** allow choosing the date ("I watered yesterday"), undo the last log, delete a wrong log entry.
- [x] **Details page:** show next water and fertilize dates, interval values, and a simple care streak or completion rate.

**Done when:** every row in the §1 table is ✅ (apart from real accounts in localStorage mode).

### Phase 3: Polish and presentation readiness (1–2 days)
- [ ] Responsive check on mobile width (360px) and desktop. (styles added, not yet checked on a real device)
- [x] Accessibility: labels tied to inputs (`htmlFor`/`id` in `PlantForm`), focus states, color contrast, `aria-live` on the toast.
- [x] Empty states and loading states; a 404 route; a "Plant not found" page with a back link.
- [x] Consolidate CSS into one clear structure; remove unused files.
- [x] "Load sample plants" button (demo data with some overdue, some due today, some upcoming) for a reliable live demo.
- [x] Replace `README.md`: what PlantPal is, features, how to run it, screenshots, tech stack.
- [ ] Deploy (Vercel or Netlify, free) and put the live URL in the slide's QR code.

**Done when:** the demo script in §6 runs end-to-end on the deployed URL.

### Phase 4: Real backend (optional, 2–3 days)
- [ ] Create a Firebase project; add `firebase` SDK; put config in `.env` (`VITE_FIREBASE_*`), never commit secrets.
- [ ] `AuthContext` → Firebase Auth (email/password + Google provider). Remove the localStorage users list.
- [ ] `PlantContext` → Firestore: `users/{uid}/plants/{plantId}` with `logs` as a subcollection or array.
- [ ] Firestore security rules: a user can read and write only their own documents.
- [ ] Optional: push reminders even when the app is closed, using Firebase Cloud Messaging + a scheduled Cloud Function, or a daily email.

### Phase 5: Recommendations from the slides (future work / stretch)
Pick based on time; each is independent.
- [x] **Plant photo uploads:** an image on create/edit, shown on cards (Firebase Storage, or a compressed base64 in localStorage mode).
- [ ] **AI care suggestions:** a "Get care tips" button on the details page that sends plant type + intervals to an LLM API through a small server/Cloud Function (never expose the API key in the browser). Suggest interval adjustments the user can accept. (a built-in, offline care guide is done; real AI needs an API key behind a server)
- [x] **Advanced scheduling:** seasonal multipliers (e.g. water less often in winter), custom task types (repot, prune, mist, rotate).
- [x] **Profile management:** a profile page (name, avatar, notification settings, reset password, delete account).
- [ ] **Global chat / achievements:** badges (first plant, 7-day streak, 10 plants), a public feed. Needs moderation; do this last. (achievements are done on the Profile page; the global chat needs a backend)

---

## 5. Suggested timeline

| Week | Work |
|---|---|
| 1 | Phase 0 + Phase 1 |
| 2 | Phase 2 |
| 3 | Phase 3 (+ start Phase 4 if needed) |
| 4+ | Phase 4 / Phase 5 items |

---

## 6. Demo script (for the "DEMO" slide)

1. Open the deployed URL (from the QR code) → landing page → **Sign up**.
2. Click **Load sample plants** → the dashboard shows Overdue / Due today / Upcoming.
3. Add a new plant ("Snake Plant", water every 14 days, fertilize every 60).
4. Mark an overdue task **Done** → it moves out of Overdue; the next date updates.
5. Open a plant's **Details** → edit its interval, view history, undo a log.
6. Show a browser notification firing for a due task.
7. Log out, log in as a different user → separate plant list.

---

## 7. Target file structure

```
PlantPal/
├─ index.html
├─ package.json
├─ vite.config.js
├─ public/
│  └─ favicon.svg
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ assets/
   ├─ components/   Header, PlantCard, PlantForm, TaskList, NotificationBell, ProtectedRoute, ReminderNotification
   ├─ pages/        Login, Dashboard, PlantDetails, NotFound (later: Profile)
   ├─ state/        AuthContext, PlantContext
   ├─ utils/        schedule.js, tasks.js, notifications.js, storage.js
   ├─ styles/
   └─ __tests__/    schedule.test.js, tasks.test.js
```
