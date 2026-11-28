# Birthday site

Static site (plain HTML/CSS/JS, walang build step).

```
index.html          ← main page
css/style.css       ← lahat ng styles
js/garden.js        ← intro animation (lily garden)
js/intro.js         ← intro, permission screen, cake, music
js/pages.js         ← letter, photo wall, song players
audio/              ← bgm.mp3, sbs.m4a, song.m4a
images/             ← music.png, cover.jpg, cover-small.jpg
photos/             ← photo-01.jpg … photo-20.jpg
```

## Run locally
Kailangan ng local server (hindi na gagana ang audio kapag double-click lang ang `index.html`, kasi `fetch()` ang gamit sa audio):

```bash
python3 -m http.server 8000     # then open http://localhost:8000
# or: npx serve
```

## Deploy (GitHub → Vercel)
1. Push this folder to a GitHub repo (`index.html` dapat nasa **root** ng repo).
2. vercel.com → **Add New → Project** → import the repo.
3. Framework Preset: **Other**. Build Command: *(blank)*. Output Directory: *(blank)*. Deploy.

## Optional files (may fallback kapag wala)
Drop these in to override the built-in versions:
- `audio/happy-birthday.mp3` – intro music (music-box synth plays if missing)
- `images/cheesecake.png` – transparent PNG for the cake (SVG cake if missing)
- `photos/bg.jpg` – background of the letter page (gradient if missing)
