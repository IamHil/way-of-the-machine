# 機械の道 · The Way of the Machine

A cinematic, scroll-driven samurai-manga portfolio for **Hil Patel, AI Engineer**. 
Built with **React 19 + TypeScript + Vite**, animated with **GSAP ScrollTrigger** and **Lenis** smooth scroll,
and deployed as static files on **Cloudflare Workers**. Node.js runs the dev server and the build.

---

## 1 · Run it on your computer

You need **Node.js 20 or newer** (`node -v` to check).

```bash
npm install        # install dependencies (first time only)
npm run dev        # open http://localhost:5173 — edits reload instantly
npm run build      # production build → dist/
npm run preview    # serve the production build at http://localhost:4173
```

## 2 · Put it on GitHub (new repo: `way-of-the-machine`)

1. On GitHub: **New repository** → name it `way-of-the-machine` → leave it empty (no README/licence) → **Create**.
2. In this folder:

```bash
git init
git add .
git commit -m "The Way of the Machine — samurai portfolio"
git branch -M main
git remote add origin https://github.com/<your-github-username>/way-of-the-machine.git
git push -u origin main
```

## 3 · Make it live on Cloudflare (free)

1. Log in to the Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository**.
2. Connect GitHub if asked, then pick **way-of-the-machine**.
3. Build settings:
   | Setting | Value |
   |---|---|
   | Project name | `way-of-the-machine` (must match `name` in `wrangler.jsonc`) |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Root directory | `/` |
4. **Deploy**. Your site appears at `https://way-of-the-machine.<your-subdomain>.workers.dev`.
5. Every `git push` to `main` now rebuilds and redeploys automatically.

**Own domain?** Worker → **Settings → Domains & Routes → Add → Custom domain** (the domain must be on Cloudflare DNS).

**Keep your current URL instead?** Your old site is the Worker `hilpatelportfolio`. Change `"name"` in `wrangler.jsonc`
to `"hilpatelportfolio"`, then in Cloudflare open that Worker → **Settings → Builds** → disconnect the old repo →
**Connect** `way-of-the-machine` with the same build/deploy commands.

**Build fails on Node version?** Add an environment variable `NODE_VERSION = 22` under Settings → Build → Variables.

**Deploy from your laptop instead of Git:** `npx wrangler login` once, then `npm run deploy`.

---

## 4 · Edit your content

Everything factual — education, internships, job, enemies' "where we met", skills, projects, contact — lives in
**`src/content/data.ts`**. Change it there; the page rebuilds from it.

- `resumeUrl`: paste a public link to your resume PDF to turn the RESUME button into a real link.
- `phone`: set to `''` to hide it.
- `skills[].show: false` hides a skill group (the "UNCONFIRMED" group is hidden until you confirm those skills).

## 5 · How it's built

```
src/
  main.tsx, App.tsx          React entry; App mounts chapters, then starts the motion engine once
  content/data.ts            all text & facts (edit me)
  chapters/Chapters.tsx      the 9 chapters as React components (markup, data → JSX)
  chapters/timelines/ch*.ts  each chapter's scroll choreography (GSAP timeline + character poses)
  components/Story.tsx       Scene, ChapterCard, Narr (word-by-word captions), Inset (close-up panels)
  components/Chrome.tsx      loader, HUD, katana progress nav, particles canvas, grain, resume dialog
  engine/engine.ts           one clock for Lenis + ScrollTrigger + particles + characters; camera helpers
  art/rig.ts                 the samurai: 2D skeletal rig with IK, walk/run, sword draw, poses, hair & cape physics
  art/art.ts, art/scenes.ts  procedural ink landscapes, enemies, brush strokes (pure SVG strings)
  styles/global.css          design system
```

**Why it feels smooth:** Lenis smooths the scroll, GSAP scrubs every timeline from it, and the characters ease toward
their target pose every frame. Everything runs on GSAP's single ticker, so scroll, camera, particles and characters
never drift apart. There are no blur or texture filters at runtime, and off-screen characters update less often.

**Accessibility:** with `prefers-reduced-motion` on, the site shows one still frame per chapter with all text, no scroll animation.
