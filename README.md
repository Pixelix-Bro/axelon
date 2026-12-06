# Axelon website

The Axelon home page and documentation, written in Axelon itself (plain JavaScript, `.axl` components).
Languages: Uzbek (`/`), English (`/en`), Russian (`/ru`).

## Run

```bash
# once, in the repository root (installs the workspace and its tools)
cd ..
yarn install        # or: npm install

# then, in website/
cd website
yarn dev            # http://localhost:3000
yarn build && yarn start
yarn export         # static site in dist/
```

`scripts/run.js` builds the framework packages (`packages/*/dist`) automatically the first time, or when
`AXELON_REBUILD=1` is set, writes the docs search index and starts the Axelon CLI. If the repository's
dependencies are missing it says so and stops.

## Where things are

| Path | What |
|---|---|
| `src/routes/[[lang]]/page.axl` | Home page (video hero with scroll-driven sectors, sections) |
| `src/routes/[[lang]]/docs/…` | Docs pages (Markdown in `src/content/docs/<lang>/`) |
| `src/components/` | Header, footer, search, docs sidebar/TOC, live background, logo, icons |
| `src/locales.js` | Interface text in three languages; `src/i18n.js` adds `useI18n()` for components |
| `src/server/` | Markdown renderer, syntax highlighter, docs loader (server only) |
| `public/hero/` | Hero video (1080p, 720p, poster) — replace the files to change it |
| `public/fonts/` | Inter, Lora Italic, Anton subsets (SIL OFL) |
| `public/brand/` | Logo mark, app icon, social preview image |
# axelon
