# For Ayesha ❤️

An interactive proposal: **Do you love me? → celebration → Will you marry me? → Insha’ALLAH finale.**

**Built with** HTML5, CSS3, SVG, Canvas and vanilla JavaScript. No build step, backend or API keys. Google Fonts is the only external resource (with fallbacks).

## Structure
```
index.html          all scenes and text
css/style.css       design and keyframes
js/animations.js    particles and fireworks
js/interactions.js  runaway NO button
js/main.js          scene flow
assets/icons/       favicon
.nojekyll           serve files as they are
```

## Run locally
Double-click `index.html`, or run `python3 -m http.server 8000` and open http://localhost:8000

## Deploy on GitHub Pages (free)
1. Sign in at github.com → **+** → **New repository**. Name it `ayesha`, choose **Public**, then **Create repository**.
2. Upload: click **uploading an existing file**, drag in the *contents* of this folder (so `index.html` is at the top level), then **Commit changes**.

   Or with Git, from inside this folder:
   ```bash
   git init
   git add .
   git commit -m "For Ayesha"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/ayesha.git
   git push -u origin main
   ```
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/ (root)**, then **Save**.
6. Wait a few minutes and refresh. Your link is `https://YOUR-USERNAME.github.io/ayesha/`

**Privacy:** the published site is public, so anyone with the link can see it. Share it only when you are ready.

## Update later
Edit a file on GitHub (pencil icon → Commit), or run:
```bash
git add . && git commit -m "Update" && git push
```
The site republishes automatically. Hard-refresh if you still see the old version.

## Before you send it
Open the live link on your phone (and on an iPhone/Safari if she uses one), and play it through. Reload to start again.
