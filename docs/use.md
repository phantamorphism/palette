# Using Palette

Copy `dist/palette.css` and `dist/palette.js` next to your page, or install the package. There is nothing to build and nothing else to load.

A project of yours installs it from GitHub, by its version. npm 12 also wants the line `allow-git=root` in `.npmrc`:

```sh
npm install -D --allow-git=all "@phantamorphism/palette@github:phantamorphism/palette#v0.2.0"
```

[This](https://github.com/phantamorphism/workerd-desktop/tree/main/.github/actions/versions) brings in small new versions by itself.

For its own letters, Geist, add `dist/fonts.css` with the `dist/fonts/` folder beside it: `<link rel="stylesheet" href="fonts.css">`. With a bundler that is `import "@phantamorphism/palette/fonts.css"`, and a single file is `@phantamorphism/palette/fonts/Geist.woff2`. Without it the system's letters stand in. The files hold the letters of Western Europe, so any other letter comes from the system too. Keep `dist/licenses/` with what you copy.

```html
<link rel="stylesheet" href="palette.css">
<script type="module" src="palette.js"></script>
<body class="ui">
  <button class="ui-button ui-main">Save</button>
</body>
```

In a script of yours: `import { ask, h, toast } from "./palette.js"`. The examples write `"@phantamorphism/palette"`, which works with a bundler, or in a plain page with an import map:

```html
<script type="importmap">{ "imports": { "@phantamorphism/palette": "./palette.js" } }</script>
```

### Only icons, or only tabs

`icon.js` and `tabs.js` are those two elements alone, 10 and 7 kB in place of 112, for a drawing in a frame or another page that needs nothing else. `icon.js` gives `icon()`, `iconNames()` and `defineIcons()`, and works without `palette.css` too. Tabs need it for their looks. Where `palette.js` is loaded, both are in it already.

```html
<script type="module" src="icon.js"></script>
<ui-icon name="gear"></ui-icon>
```

With a bundler: `import { icon } from "@phantamorphism/palette/icon.js"` and `import "@phantamorphism/palette/tabs.js"`.

## Rules

- Put `class="ui"` on `<body>`, or around the part of a page that uses the library. It sets the font, the color and the ground.
- Where HTML has the thing, use it, with a class: `<button class="ui-button">`, `<input class="ui-input">`, `<select class="ui-input">`, `<dialog>`, `<details>`. An element that starts with `ui-` is there only where a browser lacks the behavior.
- Classes and elements start with `ui-`, tokens with `--ui-`, and so do events: `ui-send`, `ui-select`, `ui-open`, `ui-close`, `ui-stop`, `ui-fold`, `ui-follow`. What an event says is in `event.detail`.
- No color, size or font of your own where a token says the same.
- Say what a thing is in ARIA and it looks that way: `aria-current` on the open row, `aria-pressed` on a button that stays down, `aria-busy` on one that works.
- A button with only an icon needs an `aria-label`. `data-ui-tip` shows the same words to whoever uses a mouse or the keyboard, and `data-ui-keys` the key that does it too. Don't put anything there that isn't said elsewhere: a finger never sees it.
- One main button in a place, if any. Everything else is quiet until it is pointed at.
- `--ui-agent` belongs to the agent: its face, its name on what it writes, what it is doing now. Nothing else is orange, and no words are set in it.
- The elements never add, move or remove what you put in them, only say what it is. The one exception is `ui-field`, which adds its mistake at the end.
- Text goes in as text. `h()`, `ask()`, `find()` and `toast()` never read markup.

## A look of your own

Set some tokens after `palette.css`. `looks/` has one file for each of artifacts, Cell and System models.

```css
:root { --ui-accent: light-dark(#7a2e8e, #e3a8f0); --ui-round: 3px; }
```

Light or dark follows the system. `data-theme="light"` or `"dark"` on `<html>`, or on a part of the page, says otherwise. Check that text can still be read on your colors.

## On one part of a page

`class="ui ui-tokens"` puts all of the tokens on that part again, as they are here. What the page sets for itself stops there, and a look of your own for that part goes on the same element: `.mine { --ui-accent: … }`. It is light or dark as the page around it is, or as its own `data-theme` says.

`palette.css` also lets the page itself be light or dark. A page that is only ever light says `:root { color-scheme: light }` after it.

## Inside a shadow root

A page's stylesheet doesn't reach in there, but tokens do. `useStyles(root)` brings the rest. In a page that has no `palette.css`, or one whose look should stay outside, put `class="ui-tokens"` on the element that the shadow root hangs on, and the tokens are in there too. `ask()`, `find()`, `toast()` and tips open on the page itself, so they need `palette.css` there.

## With React

React 19 or later uses the elements as they are: `<ui-composer busy={busy} onui-send={(e) => send(e.detail.text)}>`. Load `palette.js` once. For types, add `import type {} from "@phantamorphism/palette/react"`.

## Browsers

Safari 17.5, Chrome 123, Firefox 125, or later: the first with `light-dark()` and popovers. The app Cell is as new as the Safari on that Mac.

