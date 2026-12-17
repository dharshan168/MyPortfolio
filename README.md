# Dharshankumar S S — Portfolio

Single-page portfolio built with **HTML5, CSS3, Vanilla JS (ES6+), AngularJS 1.8.3 and the Supabase JS SDK** — no frameworks, no build step.

## Folder structure
```
index.html          markup + AngularJS bindings
styles.css          White + Royal Blue glassmorphism theme
app.js              directives, services, controllers
config.js           ALL your content + Supabase keys (edit this)
assets/             profile.jpg, resume.pdf (add yours)
icons/  certificates/   reserved for favicons / local files
supabase/setup.sql  table, RLS policies, private bucket
```

## 1. Personalise
Open `config.js` and replace every `EDIT` placeholder (email, socials, school names, CGPA, project links…).
Add `assets/profile.jpg` and `assets/resume.pdf`. Skill percentages and project descriptions are starting suggestions — adjust to be honest and accurate.

## 2. Supabase (certificates + admin)
1. Create a project at supabase.com.
2. SQL Editor → paste `supabase/setup.sql`, replace `you@example.com` with your admin email (3 places), run.
3. Authentication → Users → **Add user** (your email + password). Then Providers → Email → disable public sign-ups.
4. Project Settings → API → copy **Project URL** and **anon public key** into `config.js`.
   Never use the `service_role` key in front-end code.

**Security model:** RLS exposes only `is_published = true` rows to visitors; the bucket is private and files are served via short-lived signed URLs (only for published certificates); only your admin email can write or read drafts.

## 3. Admin dashboard
Visit `https://<your-site>/#/admin-dharshan-7x4q` (change the route in `config.js → adminRoute`). It is not linked anywhere on the site. Sign in to add / edit / delete certificates, toggle Published ↔ Draft, and upload PDF/PNG/JPG (max 10 MB). Note: the upload bar is an estimate, as supabase-js does not expose real upload progress.

## 4. Deploy to GitHub Pages
```
git init && git add . && git commit -m "Portfolio"
git branch -M main && git remote add origin https://github.com/<you>/<you>.github.io.git
git push -u origin main
```
Repo → Settings → Pages → Deploy from branch `main` / root. In Supabase → Authentication → URL Configuration, add your Pages URL as Site URL.

## 5. Contact form
Uses `mailto:` now. To upgrade, edit `ContactService.send()` in `app.js` (EmailJS, Resend via an Edge Function, or `supabase.functions.invoke`) and set `contact.provider` in `config.js`.

## Notes
- Without Supabase keys the Certificates section shows demo entries so the layout is previewable.
- The admin route is "hidden", not a security boundary — real protection comes from Supabase Auth + RLS.
