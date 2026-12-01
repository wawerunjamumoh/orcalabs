# Developer guide

Commands for running, testing and shipping the OrcaLabs portfolio — locally and with Docker.

**Stack:** Angular 22 · TypeScript · Tailwind CSS v4 · Vitest · nginx (container runtime)

---

## 1. Prerequisites

| Tool | Version | Notes |
| :-- | :-- | :-- |
| Node.js | 24.x (or 22.12+) | `node -v` |
| npm | 11.x | ships with Node 24 |
| Docker | 24+ with Compose v2 | `docker -v`, `docker compose version` |

---

## 2. Local development

```bash
npm install          # install dependencies (first run, or after package.json changes)
npm start            # dev server → http://localhost:4200, hot reload on save
```

Run tests and a production build:

```bash
npm test             # Vitest unit tests (add -- --watch=false for a single run)
npm run build        # production build → dist/Orcalabs-potfolio-project/browser
npm run watch        # rebuild on change in the development configuration
```

Formatting is handled by Prettier (`.prettierrc`):

```bash
npx prettier --write .
```

---

## 3. Docker — development

Runs the Angular dev server inside Node, with the repo bind-mounted for hot reload.
`node_modules` lives in a named volume, so it never collides with your host install.

```bash
docker compose --profile dev up            # start (foreground, logs streamed)
docker compose --profile dev up -d         # start in the background
docker compose --profile dev logs -f       # follow logs
docker compose --profile dev down          # stop and remove the container
```

Then open **http://localhost:4200**.

The first start runs `npm ci` inside the container, so give it a minute.
Source edits on your machine reload the page automatically (`--poll 2000` keeps
file watching reliable across bind mounts, including on Windows/macOS).

Reset the container's dependencies after changing `package.json`:

```bash
docker compose --profile dev down -v       # also removes the node_modules volume
docker compose --profile dev up
```

---

## 4. Docker — production

A multi-stage build compiles the app with Node and serves the static output from
nginx (SPA fallback, gzip, immutable asset caching, security headers, healthcheck).

```bash
docker compose --profile prod up -d --build   # build image and start → http://localhost:8080
docker compose --profile prod ps              # container + health status
docker compose --profile prod logs -f         # follow nginx logs
docker compose --profile prod down            # stop and remove
```

Rebuild after any source change — the image contains a compiled snapshot:

```bash
docker compose --profile prod build --no-cache
docker compose --profile prod up -d
```

### Without Compose

```bash
docker build -t orcalabs-portfolio:latest .
docker run -d -p 8080:80 --name orcalabs-portfolio orcalabs-portfolio:latest
docker logs -f orcalabs-portfolio
docker stop orcalabs-portfolio && docker rm orcalabs-portfolio
```

### Image notes

- Base images: `node:24-alpine` (build) → `nginx:1.29-alpine` (runtime).
- The app is a single-page site, so nginx rewrites unknown paths to `index.html`.
- `index.html` is served `no-cache`; hashed JS/CSS and fonts are cached long-term.
- Fonts (DM Sans, Manrope) are **self-hosted** in `public/fonts`, so the build needs
  no access to Google Fonts. This keeps CI and offline builds reliable.
- `HEALTHCHECK` hits `/` every 30s; check with
  `docker inspect --format '{{.State.Health.Status}}' orcalabs-prod`.
- Change the host port in `docker-compose.yml` if `8080` is taken
  (`'3000:80'` → http://localhost:3000).

---

## 5. Configuration

The contact form endpoint is compiled into the build from
[`src/environments/environment.ts`](src/environments/environment.ts):

```ts
export const environment = {
  contactEndpoint: 'https://script.google.com/macros/s/…/exec',
};
```

Because this is a static build, changing the endpoint requires a rebuild
(`npm run build` or `docker compose --profile prod build`). The Google Apps Script
side — sheet setup, redeploying, and email notifications — is documented in
[`docs/contact-form-google-sheets.md`](docs/contact-form-google-sheets.md).

---

## 6. Shipping

The image is portable: push it to any registry and run it on any host with Docker.

```bash
docker build -t <registry>/orcalabs-portfolio:<tag> .
docker push <registry>/orcalabs-portfolio:<tag>
```

The live deployment is currently on Vercel: **https://orcalabs-delta.vercel.app**

---

## 7. Troubleshooting

| Symptom | Fix |
| :-- | :-- |
| `port is already allocated` | Change the host port in `docker-compose.yml`, or stop whatever is using 8080/4200 |
| Dev container exits during `npm ci` | Usually a network blip — rerun `docker compose --profile dev up` |
| Hot reload not firing | Confirm you started with the `dev` profile; polling is already enabled |
| Changes missing in production | Rebuild: the image holds a compiled copy, not your working tree |
| `docker compose up` does nothing | Services use profiles — pass `--profile dev` or `--profile prod` |
| Fonts missing offline | They are served from `public/fonts`; check `dist/…/browser/fonts` exists after a build |
