# PlantPal: Home Plant Care Reminder System

PlantPal helps you keep a consistent plant care routine. Add your plants, set how often each needs
water and fertilizer, and PlantPal works out what is due, what is overdue, and what is coming up.

## Features

- **No login needed:** open the app and start adding plants. Your data stays in your browser.
- **Plant profiles:** name, type, notes, photo, watering and fertilizing intervals.
- **Automatic schedules:** the next due date is worked out from the last time you logged each task.
- **Custom reminders:** add your own tasks (mist, prune, repot...) with their own intervals.
- **Seasonal watering:** optionally water about 50% less often in winter and 20% more often in summer.
- **Dashboard:** overdue, due today and upcoming (7 days) tasks, with one-click **Done**, plus plant search.
- **Reminders:** an in-app toast, a bell with the overdue count, and optional browser notifications.
- **Logging:** pick the date of a task, undo the last log, or delete any log entry.
- **Care tips:** built-in guide for common plants with suggested intervals you can apply.
- **Profile page:** display name, notification settings, achievements, and an option to erase your data.
- **Demo data:** "Load sample plants" fills the dashboard with overdue, due-today and upcoming tasks.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit and UI tests
npm run lint
npm run build    # production build in dist/
```

## Tech

React 19, React Router 7, Vite 7, date-fns, Vitest + Testing Library.

## How data is stored

Everything (plants, photos, settings) is stored in your browser's `localStorage`. Data does not sync between
devices or browsers, and clearing site data erases it. There are no accounts.

## Project structure

```
src/
  components/   Header, PlantCard, PlantForm, TaskList, NotificationManager, ...
  pages/        Dashboard, PlantDetails, Profile, NotFound
  state/        PlantContext
  utils/        schedule, tasks, plants, careTips, achievements, notifications, image, sample
  __tests__/    schedule, tasks and app tests
```

## Roadmap

See [PLAN.md](PLAN.md). Not built yet: cloud sync (Firebase), AI-generated care suggestions,
and a global chat. Each needs an external service or API key.
