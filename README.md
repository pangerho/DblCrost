# Crisscross — Deploy Your Own Copy

This is a real, standalone web app (no Claude account needed to play). It uses two free services:

- **Supabase** — holds the shared game data (room codes, board state, scores). Free tier.
- **Vercel** — hosts the actual website and gives you a real URL. Free tier.

Both steps below are done entirely in your browser — no terminal, no command line, no local installs required.

Total time: about 15 minutes.

---

## Part 1 — Set up Supabase (the shared "database")

1. Go to **[supabase.com](https://supabase.com)** and sign up for a free account.
2. Click **"New project."** Give it any name (e.g. "crisscross"), set a database password (save it somewhere, you won't need it again for this), pick any region, and click **Create**. Wait ~1 minute for it to finish setting up.
3. Once it's ready, click the **SQL Editor** icon in the left sidebar (looks like `>_`).
4. Click **"New query"**, paste in the following, and click **Run**:

    ```sql
    create table games (
      id text primary key,
      state text not null,
      updated_at timestamptz default now()
    );

    alter table games enable row level security;

    create policy "public read" on games for select using (true);
    create policy "public insert" on games for insert with check (true);
    create policy "public update" on games for update using (true);
    ```

   This creates the one table the game needs, and opens it up so anyone with the site link can read/write game data — no login required for players, by design. (This is fine for a casual game with friends; don't put anything sensitive in it.)

5. Click **Settings** (gear icon, bottom of left sidebar) → **API**.
6. You'll see **"Project URL"** and an **"anon public"** key. Keep this tab open — you'll copy both into the code in Part 3.

---

## Part 2 — Put the code on GitHub

1. Go to **[github.com](https://github.com)** and sign up for a free account if you don't have one.
2. Click the **"+"** icon (top right) → **"New repository."**
3. Name it `crisscross` (or anything), leave it **Public**, and click **"Create repository."**
4. On the new (empty) repo page, click **"uploading an existing file."**
5. Drag in **every file and folder from this project** (unzip it first if you downloaded a zip) — keep the folder structure (the `src` folder should stay a folder).
6. Scroll down, click **"Commit changes."**

---

## Part 3 — Add your Supabase credentials

1. In your GitHub repo, open `src/supabaseClient.js` and click the **pencil icon** to edit it directly in the browser.
2. Replace `PASTE_YOUR_SUPABASE_PROJECT_URL_HERE` with the Project URL from Part 1, step 6.
3. Replace `PASTE_YOUR_SUPABASE_ANON_PUBLIC_KEY_HERE` with the anon public key from the same place.
4. Click **"Commit changes."**

---

## Part 4 — Deploy to Vercel (get your real URL)

1. Go to **[vercel.com](https://vercel.com)** and sign up for a free account — choose **"Continue with GitHub"** so it can see your repo.
2. Click **"Add New..." → "Project."**
3. Find and **Import** your `crisscross` repo.
4. Vercel auto-detects it's a Vite project — leave all settings as default.
5. Click **"Deploy."** Wait about a minute.
6. You'll get a real URL like `crisscross-yourname.vercel.app` — that's it. That's the link.

---

## Playing it

Send that Vercel URL to anyone — it opens in any browser (Safari, Chrome, whatever), on any device, with no Claude account or login of any kind needed. Bookmark it or add it to your home screen for quick access.

---

## Making changes later

If you ever want to tweak the game (word lists, scoring, colors, etc.) and hand me an updated file:
1. Edit `src/App.jsx` in GitHub the same way you edited `supabaseClient.js` (pencil icon → edit → commit), or upload a replacement file the same way you did in Part 2.
2. Vercel automatically redeploys within a minute or two of any commit — no need to repeat Part 4.

## If something's not working

- **"No game found" for a code that should exist:** Double check `src/supabaseClient.js` has your real URL/key, not the placeholder text, and that the SQL in Part 1 step 4 ran without errors.
- **Blank page after deploying:** Check Vercel's deployment logs (click into the deployment) for a build error — most likely a typo introduced while editing a file in GitHub's web editor.
- **Want to test changes before committing to GitHub:** that requires Node.js installed locally and running `npm install` then `npm run dev` in a terminal — a bigger ask, so only worth it if you're going to be making a lot of changes.
