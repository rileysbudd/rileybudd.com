# rileybudd.com

Personal site. Astro builds a static site; Caddy serves it.

## Architecture

```
src/**  --( astro build )-->  dist/  --( COPY into image )-->  Caddy  -->  :80 / :443
```

- **Astro** (`output: 'static'`) emits plain HTML/CSS/JS into `dist/`. No Node
  process runs in production.
- **Caddy** serves `dist/` from `/srv`, handles clean URLs, compression,
  caching headers, the custom 404, and automatic HTTPS via Let's Encrypt.
- **Docker** builds both in one multi-stage image: `node:24-alpine` builds,
  `caddy:2-alpine` serves.

`build.format: 'file'` in `astro.config.mjs` and `try_files {path} {path}.html`
in the `Caddyfile` are a matched pair — `/about` resolves to `dist/about.html`
with no redirect. Changing one means changing the other.

## Layout

```
astro.config.mjs     Astro config (static output, site URL, sitemap)
Caddyfile            Caddy config; same file for local and production
Dockerfile           Multi-stage: node build -> caddy serve
docker-compose.yml   Production deploy; persists certs in named volumes
.env.example         Copy to .env to set the production domain
public/              Copied verbatim to the site root (favicon, robots.txt)
src/
  components/        Header, Footer
  layouts/           BaseLayout — <head>, meta tags, page shell
  pages/             File-based routes: index, about, 404
  styles/global.css  Design tokens and resets
  consts.ts          Site title, description, nav links
  version.ts         Resolves build provenance (git SHA, branch, build id)
```

## Local development

```bash
npm install
npm run dev        # http://localhost:4321, hot reload
```

Other scripts: `npm run build` (writes `dist/`), `npm run preview` (serve the
build with Astro's own server), `npm run check` (type-check).

To exercise the real Caddy path locally, either run Caddy directly against a
build — it defaults to `:8080` when `SITE_ADDRESS` is unset —

```bash
npm run build && caddy run --config Caddyfile
# note: `root * /srv` in the Caddyfile expects the container path; for a
# bare-metal run point it at ./dist instead
```

or just use Compose, which builds the image and serves on `:80`:

```bash
docker compose up --build
```

## Production

```bash
cp .env.example .env       # set SITE_ADDRESS to the real domain
GIT_SHA=$(git rev-parse HEAD) GIT_BRANCH=$(git rev-parse --abbrev-ref HEAD) \
  docker compose up -d --build
```

With `SITE_ADDRESS=rileybudd.com, www.rileybudd.com`, Caddy provisions
certificates automatically and redirects HTTP to HTTPS. Ports 80 and 443 must
be reachable from the internet for the ACME challenge to succeed.

The `caddy_data` volume holds issued certificates. Keep it — deleting it forces
re-issuance on every deploy and can trip Let's Encrypt rate limits.

## Knowing what is deployed

Two endpoints are generated at build time:

- `/version.txt` — the bare 40-character commit SHA, nothing else, so it
  compares directly against `git rev-parse HEAD`.
- `/version.json` — `commit`, `branch`, `buildId`, and `builtAt`. The
  `buildId` is a fresh UUID per build, which distinguishes two deploys of the
  same commit.

```bash
curl -s https://rileybudd.com/version.txt
# b36f207344e74c8ddfb4e8152bfe05650544587a

[ "$(curl -s https://rileybudd.com/version.txt)" = "$(git rev-parse HEAD)" ] \
  && echo "in sync" || echo "STALE"
```

Both work under `npm run dev` too, reading the local repo directly.

`.dockerignore` excludes `.git`, so an image build has no repository to query
and reads `GIT_SHA` / `GIT_BRANCH` / `BUILD_ID` build args instead — that is
what the deploy command above passes. Omit them and the endpoints report
`unknown` rather than failing the build.

Caddy serves both with `Cache-Control: no-store`. Without that a cached
response would report a stale deploy, which defeats the point.

## Adding a page

Drop a `.astro` file in `src/pages/`; the path becomes the route. Wrap the
content in `BaseLayout` and add an entry to `NAV_LINKS` in `src/consts.ts` if it
belongs in the nav.

Subdirectories nest as you would expect. Because `build.format` is `'file'`, a
directory's `index.astro` emits a sibling `.html` rather than a file inside it:

```
src/pages/work/index.astro       ->  /work             dist/work.html
src/pages/work/project-a.astro   ->  /work/project-a   dist/work/project-a.html
src/pages/work/deep/nested.astro ->  /work/deep/nested dist/work/deep/nested.html
src/pages/work/[slug].astro      ->  /work/<slug>      one file per getStaticPaths entry
```

Caddy redirects any trailing slash (308) before resolving, so `/work/` and
`/work` both land on the same page.
