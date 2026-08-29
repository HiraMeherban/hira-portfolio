# Hira Meherban — Portfolio (React)

A professional, editorial-style portfolio built with React + Vite. Light/dark mode,
component-based structure, and content pulled from one central data file so it's easy
to update.

## Design

- **Layout:** a fixed left sidebar (name, nav, socials, theme toggle) with content
  scrolling on the right — a structural change from a stacked top-navbar page, not
  just a recolor.
- **Palette:** warm charcoal (`#121110` dark / `#FAF7F2` light) with a single burnt-copper
  accent (`#C4602A` / `#E48242`) — no blue, no green or teal.
- **Type:** Space Grotesk (headings) + Inter (body).
- **Signature touches:** oversized faint section numbers behind each heading, a
  scroll-spy sidebar nav that highlights the section you're reading, and a manifesto-style
  hero statement instead of a repeated name/photo block.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Edit your content

Everything text-based — name, bio, skills, projects, education, certifications, contact
info — lives in **`src/data/profile.js`**. Change it there and every section updates
automatically. You don't need to touch the component files unless you want to change
layout or styling.

To change colors, open **`src/index.css`** and edit the CSS variables at the top
(`--primary`, `--gold`, `--bg`, etc.) — both the light and dark palettes are defined
there.

## Build for production

```bash
npm run build
```

This creates a `dist/` folder with the production-ready site.

## Deploy

### Option A — Vercel
1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import the repo.
3. Framework preset: **Vite**. Leave build settings as default (`npm run build`, output `dist`).
4. Click **Deploy**.

### Option B — Netlify
1. Push this project to a GitHub repository.
2. Go to [netlify.com](https://netlify.com), click **Add new site → Import an existing project**.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Click **Deploy site**.

## Submit

Once deployed, submit both:
1. Your GitHub repository link.
2. Your live Vercel/Netlify link.
