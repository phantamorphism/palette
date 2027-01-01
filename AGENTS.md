# Working on this code

To use the library, read `dist/llms.txt`. This page is for changing it.

| | |
|---|---|
| `src/tokens.css` | The tokens, each with a comment that says what it is for |
| `src/ui.css` | The looks. No color, size or font that isn't a token |
| `src/*.js` | One file for each element, `base.js` for what they share, `index.js` for the order |
| `src/fonts.css`, `src/fonts/` | Its letters. A page can leave them out |
| `licenses/` | Of what came from elsewhere. They go along into `dist/` |
| `looks/` | Tokens for a project's own look |
| `examples/parts/` | One file for each piece: a comment with title, group and when to use it, then the example |
| `types/` | Written by hand |
| `app.json`, `cell/` | The examples as an app in Cell. `cell/web.js` names each file it serves |
| `build.js` | Puts `dist/` and `cell/examples.html` together |

`npm start` builds and shows the examples on port 8780. Change something, start it again and reload.

Before you push, `npm ci`, then `npm run build` and `npm test`. The tests need a browser: `npx playwright install chromium` once, or `CHROME=/path/to/chrome`. `BROWSER=webkit` tries Safari's engine, which Cell runs in on a Mac, and `FIREFOX=/path/to/firefox` the Firefox that people have.

## Versions

Every merge to main gets the next small version, as a tag such as `v0.3.1`, from `.github/workflows/versions.yml`. Once a day the same file brings in small new versions of the projects this one uses, if the tests pass. So nobody raises the last number. If a change may ask for changes in a project that uses this one, or looks different there, raise the middle number of `version` in `package.json` in the same pull request. [How it works](https://github.com/phantamorphism/workerd-desktop/tree/main/.github/actions/versions).

## Rules

- `dist/palette.css`, `dist/palette.js`, `dist/icon.js`, `dist/tabs.js`, `dist/llms.txt` and `cell/examples.html` are committed. Change `src/`, build, and commit both. A test compares them.
- No dependencies for whoever uses it. `devDependencies` are only for the tests.
- The files in `src/` become one script, so no two may use the same name at the top. Imports are one line each, and exports are `export const`, `export function` or a list in `index.js`.
- A name that goes, or that means something else now, is written down in `docs/changes.md`.
- A new element needs a behavior that browsers lack. Otherwise it is a class.
- An element never adds, moves or removes what somebody put in it.
- It has to load where there is no page, twice on the same page, and in a shadow root.
- A new piece comes with an example, types, and a test that uses the keyboard. A new color comes with a check in `test/tokens.test.js`.
- Text goes in as text. No `innerHTML`.
