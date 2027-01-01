# Hamza Fattouh — portfolio

Static portfolio for [https://hamza-fatouh.github.io](https://hamza-fatouh.github.io).

The site is plain HTML, CSS, and a small JavaScript file. GitHub Pages can serve the repository root directly.

## Local preview

```bash
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173`.

## Deploy

GitHub Pages for this user site is currently set to deploy from the `main` branch root. After this work is merged to `main`, the site publishes automatically.

A GitHub Actions workflow is also included at `.github/workflows/pages.yml`. If you prefer Actions as the Pages source, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

## Profile photo

The hero avatar and the About section both use one file: `assets/profile.jpg`.

Replace that file with a square portrait. A recommended size is 800×800 pixels, saved as JPG or WebP. Keep the filename `assets/profile.jpg` so both places update together. The current file is a neutral initials placeholder.

## Screenshots

- Public product screenshots were captured from the live sites.
- Dr. Cosmo POS and ReplaYa inbox screenshots come from local runs with dummy data only.
- Clinova uses a live public screenshot. Local admin capture was blocked because the private backend could not be cloned in this environment.
- Rakli and the school platform use placeholder frames marked with `TODO` comments in `index.html`.
