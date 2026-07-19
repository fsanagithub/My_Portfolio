# MERN Developer Portfolio

A small, one-page, dark-themed portfolio built with **React + Vite**. Sections: intro, projects, skills, contact, and a CV download button. No backend needed — it's a static site.

---

## 1. Run it locally

You need **Node.js** installed (v18+ recommended). Check with:

```bash
node -v
```

Then, inside the project folder:

```bash
npm install
npm run dev
```

This starts a local dev server (usually `http://localhost:5173`). Open it in your browser — it hot-reloads as you edit.

To build a production version (just to check it works):

```bash
npm run build
npm run preview
```

---

## 2. Customize it (do this before deploying)

- **Your info**: open `src/App.jsx` and replace:
  - `Your Name`, the email, GitHub and LinkedIn links (search for `your-username` and `youremail@example.com`)
  - the `projects` array — swap in your real project names, descriptions, tech tags, and links (`live` and `code`)
  - the `skills` array — your real tech stack
- **Colors/fonts**: all design tokens are CSS variables at the top of `src/index.css` (`:root { ... }`) — change `--accent`, `--bg`, fonts, etc. in one place.
- **Page title/description**: edit the `<title>` and `<meta name="description">` tags in `index.html`.

## 3. Add your CV download

The "Download CV" buttons link to `/cv.pdf`. To make them work:

1. Export your CV as a PDF.
2. Rename it to `cv.pdf`.
3. Put it inside the `public/` folder (i.e. `public/cv.pdf`).

Vite copies everything in `public/` as-is to the site root, so `public/cv.pdf` becomes `yoursite.com/cv.pdf` automatically — no code changes needed. If you'd rather show a filename other than `cv.pdf` when downloaded, change:

```jsx
<a href="/cv.pdf" download>Download CV</a>
```

to:

```jsx
<a href="/cv.pdf" download="YourName-CV.pdf">Download CV</a>
```

---

## 4. Deploy for free on Vercel

Yes — Vercel's free (Hobby) plan is a great fit for this: static React/Vite sites deploy in minutes with a free `yourproject.vercel.app` URL, HTTPS, and auto-deploys on every git push.

### Option A — via GitHub (recommended, gives you auto-deploys)

1. Push this project to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → sign up/log in with GitHub (free).
3. Click **Add New → Project**, select your repo.
4. Vercel auto-detects Vite. Confirm these build settings (usually pre-filled):
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
5. Click **Deploy**. In ~1 minute you'll get a live URL like `your-portfolio.vercel.app`.
6. From now on, every `git push` to `main` auto-redeploys the live site.

### Option B — via Vercel CLI (no GitHub needed)

```bash
npm install -g vercel
vercel login
vercel
```

Follow the prompts (defaults are fine). Run `vercel --prod` when you want to push a production update.

### Custom domain (optional, still free on the hosting side)

In your Vercel project → **Settings → Domains**, you can attach a custom domain if you own one (domain registration itself isn't free, but Vercel doesn't charge extra to host it).

---

## 5. Notes

- This is a static site — no database, no server. Perfect for a simple portfolio.
- Contact section currently uses `mailto:` links (opens the visitor's email client). If you later want an actual contact **form** that emails you, that needs a small backend or a free service like Formspree — ask if you want that added.
- Tech stack: React 18, Vite 5, plain CSS (no framework), Google Fonts (Space Grotesk, Inter, JetBrains Mono).
