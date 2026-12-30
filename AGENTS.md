# AGENTS.md

SillyTavern browser extension (React + TypeScript + Vite) that generates/revises character cards and lorebooks using SillyTavern connection profiles and its global `SillyTavern` runtime API.

## Commands

- Install: `npm install`
- Typecheck + production build: `npm run build` (`tsc && vite build --mode production`)
- Typecheck only: `npx tsc --noEmit`
- Dev watch build: `npm run dev` — this is `vite build --watch`, NOT a dev server; there is no standalone app to open in a browser.
- Tests: `npm test` runs Vitest in watch mode. For one-shot / single file: `npx vitest run` or `npx vitest run src/test/parser.test.ts`.

## Build / packaging quirks

- `manifest.json` loads `dist/index.js` and `dist/style.css`; Vite builds the library from `src/index.tsx` as ESM and must keep those filenames. `emptyOutDir: false` preserves existing `dist/` output.
- `sillyTavernExternalsPlugin` in `vite.config.ts` marks imports containing `../../../` (from `sillytavern-utils-lib` into SillyTavern core scripts) as external for builds, resolved by the SillyTavern host at runtime. Under `VITEST` those imports are not externalized; tests avoid/bound code that touches them.
- Source imports use `.js` extensions even for `.ts`/`.tsx` files (e.g. `./settings.js`). Keep that convention.
- Vite only runs at build time; assets in `dist/` are committed/tracked artifacts — rebuild after source changes that affect runtime.

## Architecture / entrypoints

- `src/index.tsx`: extension init. Checks `globalContext.ConnectionManagerRequestService` exists, initializes settings, renders `templates/settings.html` into `#extensions_settings`, mounts React settings and `PopupManager` into the SillyTavern DOM, and injects popup icons into SillyTavern button containers.
- `src/settings.ts`: `ExtensionSettings` schema, defaults, `initializeSettings()`, and `settingsManager` (`sillytavern-utils-lib` `ExtensionSettingsManager`, key `charCreator`). Settings are persisted through ST's extension settings, not directly.
- `src/generate.ts`: main character-field generation flow via `buildPrompt`/`Generator` from `sillytavern-utils-lib`; resolves the selected connection profile (`globalContext.extensionSettings.connectionManager.profiles` and `CONNECT_API_MAP`) and builds Handlebars prompt templates.
- `src/request.ts`: plain and structured (Zod schema) LLM requests, native JSON-schema vs prompt-engineered JSON/XML modes, streaming via `Generator`.
- `src/parsers.ts`: response extraction for `xml`/`json`/`none` output formats; `src/schema-to-example.ts` converts Zod schemas to examples for non-native modes.
- `src/constants.ts`: all default prompt/format templates. `src/handlebars-helpers.ts` registers custom Handlebars helpers used by prompts.
- `src/components/MainPopup.tsx` and `ReviseSessionChat.tsx` are the largest UI flows; `src/browser-storage.ts` persists revision sessions to IndexedDB (with localStorage fallback/migration).
- `templates/settings.html` is the only Handlebars/ST template; most settings UI is React in `src/components/Settings.tsx`.

## Testing

- Vitest is configured in `vite.config.ts` with `globals: true`, `environment: 'jsdom'`, and only `src/test/**/*.test.ts` (no `.tsx` tests currently, no setup file).
- Tests are unit tests for pure modules (`parsers`, `handlebars-helpers`, world-info helpers, browser storage) and import from `../*.js`. Code that depends on SillyTavern globals or `sillytavern-utils-lib` runtime imports needs mocking before it can be tested.
