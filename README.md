# Trillion Trajectory

The Altitude Diagnostic Suite — front-end + backend contract, built from the
original design. This is a real, runnable web app (not a prototype): it has a
working scoring engine, real accounts, saved diagnostics, and e-book access
gating.

---

## Running it on your Mac (step by step)

You only need to do step 1 once.

1. **Install Node.js** (the engine that runs the app) — download the "LTS"
   version from <https://nodejs.org> and run the installer. Already done? Skip.

2. **Open Terminal**, then go into this folder and install the pieces the app
   needs (also a one-time step):

   ```bash
   cd "$HOME/Desktop/Adwa Projects - Claude Code/Trillion Trajectory/app"
   npm install
   ```

3. **Start the app**:

   ```bash
   npm run dev
   ```

   It opens automatically at <http://localhost:5173>. Leave the Terminal window
   open while you use it; press `Ctrl+C` there to stop.

---

## Demo mode vs. Live mode

- **Demo mode (default):** accounts and saved diagnostics are stored only in
  your own browser. Nothing leaves your computer. Great for trying everything.
  A dark banner at the top says "Demo mode".

- **Live mode:** real accounts + a real shared database, via Supabase (free to
  start). To switch on:
  1. Create a project at <https://supabase.com>.
  2. In the project: **SQL Editor → New query**, paste the contents of
     [`supabase/schema.sql`](supabase/schema.sql), and click **Run**.
  3. In the project: **Settings → API**, copy the **Project URL** and the
     **anon public** key.
  4. Copy `.env.example` to a new file named `.env.local` and paste those two
     values in.
  5. Restart the app (`Ctrl+C`, then `npm run dev`). The demo banner disappears.

The app talks to a single [backend "contract"](src/lib/backend/contract.ts), so
switching between demo and live changes nothing about how the screens work.

---

## How the project is organized

```
app/
├── index.html                 the page shell + fonts
├── src/
│   ├── lib/
│   │   ├── data/              all content: framework, cases, e-book, strings
│   │   ├── engine/            the scoring math (with tests)
│   │   └── backend/           THE BACKEND CONTRACT + demo & Supabase versions
│   ├── context/               shared state (auth, language, working diagnostic)
│   ├── components/            reusable UI (nav, radar, modal, buttons)
│   └── features/              one folder per screen (home, diagnostic, …)
└── supabase/schema.sql        the database setup for going live
```

## Useful commands

| Command            | What it does                                   |
| ------------------ | ---------------------------------------------- |
| `npm run dev`      | Run the app locally (what you use day to day)  |
| `npm run build`    | Produce the optimized files for hosting        |
| `npm test`         | Run the scoring-engine tests                   |
| `npm run typecheck`| Check the code for type errors                 |
