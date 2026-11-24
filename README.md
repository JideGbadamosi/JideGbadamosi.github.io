# babajide-gbadamosi.github.io

Personal portfolio site. Plain HTML/CSS/JS: no framework, no build step.

## Files

| File | What it is |
|---|---|
| `content.js` | **All text on the site.** Edit this to update anything. |
| `index.html` | Home page skeleton and meta tags |
| `project.html` | Project page template. Each project lives at `project.html?p=<id>` (e.g. `?p=mesi`), using the `id` set in `content.js` |
| `assets/css/style.css` | Design: colors, layout, light and dark themes |
| `assets/js/main.js` | Renders `content.js` and draws the project diagrams |
| `assets/img/headshot.jpg` | Headshot (900×900) |
| `Babajide_Gbadamosi_Resume.pdf` | Resume linked by every "Resume" button |

## Preview locally

```bash
cd ~/Downloads/Career/personal-website && python3 -m http.server 8765
```

Then open http://localhost:8765. Opening `index.html` by double-clicking also works.

## Publish free on GitHub Pages (URL: https://jidegbadamosi.github.io)

1. On GitHub, create a **public** repository named exactly `JideGbadamosi.github.io`.
2. Upload these files into it. Either drag them in on the repo page ("Add file → Upload files"), or run:

```bash
cd ~/Downloads/Career/personal-website
git init && git add . && git commit -m "Personal site"
git branch -M main
git remote add origin https://github.com/JideGbadamosi/JideGbadamosi.github.io.git
git push -u origin main
```

3. In the repo, go to **Settings → Pages**. Set the source to **Deploy from a branch**, then choose `main` and `/ (root)`.
4. The site goes live at https://jidegbadamosi.github.io within a minute or two.

**Custom domain (optional, about $12/yr):** buy a domain such as `babajidegbadamosi.com`. Enter it under Settings → Pages → Custom domain, then add the DNS records GitHub shows you.

## Common updates

- **New resume:** replace `Babajide_Gbadamosi_Resume.pdf`, keeping the same filename.
- **Link a project's code:** in `content.js`, set `repo: "https://github.com/JideGbadamosi/<repo>"` on that project. A "View code" button then appears in its details view. Leave `repo` empty for Duke course code that can't be public.
- **New job or project:** copy an existing block in `content.js` and edit it.
- **Photo:** replace `assets/img/headshot.jpg` with a square image.
