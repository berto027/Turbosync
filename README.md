# Turbosync

Static catalog of Francisco Designs watch faces. On an iPhone, tap **Turbosync** under a face, choose Clockology, then tap Sync. The face file is sent straight across.

GitHub Pages should deploy from the `main` branch, folder `/` (root). The site is https://berto027.github.io/Turbosync/.

- `index.html` — the catalog
- `faces/` — Clockology `.clock2` files, under their real filenames
- `img/` — preview images and the Turbosync badge
- `.nojekyll` — tells GitHub Pages not to run Jekyll

To check it locally:

```bash
python3 -m http.server 8765
```

Then open http://127.0.0.1:8765/
