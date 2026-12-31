# Using Palette

Copy `dist/palette.css` and `dist/palette.js` next to your page, or install the package. There is nothing to build and nothing else to load.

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

## Rules

- Put `class="ui"` on `<body>`, or around the part of a page that uses the library. It sets the font, the color and the ground.
- Where HTML has the thing, use it, with a class: `<button class="ui-button">`, `<input class="ui-input">`, `<dialog>`, `<details>`. An element that starts with `ui-` is there only where a browser lacks the behavior.
- Classes and elements start with `ui-`, tokens with `--ui-`, and so do events: `ui-send`, `ui-select`, `ui-open`, `ui-close`, `ui-stop`, `ui-fold`, `ui-follow`. What an event says is in `event.detail`.
- No color, size or font of your own where a token says the same.
- Say what a thing is in ARIA and it looks that way: `aria-current` on the open row, `aria-pressed` on a button that stays down, `aria-busy` on one that works.
- A button with only an icon needs an `aria-label`.
- The elements never add, move or remove what you put in them, only say what it is. The one exception is `ui-field`, which adds its mistake at the end.
- Text goes in as text. `h()`, `ask()` and `toast()` never read markup.

## A look of your own

Set some tokens after `palette.css`. `looks/` has three brands to choose from, `signal.css`, `gouache.css` and `atlas.css`, and one file for each of artifacts, Cell and System models. A brand brings its letters: keep `looks/fonts/` next to it.

```html
<link rel="stylesheet" href="palette.css">
<link rel="stylesheet" href="looks/gouache.css">
```

```css
:root { --ui-accent: light-dark(#7a2e8e, #e3a8f0); --ui-round: 3px; }
```

A side can have a ground of its own: the `--ui-side-` tokens hold in the side of a `ui-shell`, and in any part with the class `ui-side`. In there `--ui-text`, `--ui-field` and the others mean the side's, so what you put in needs nothing of its own. Tokens that are worked out from others, the side's among them, are set again wherever `data-theme` is. So a look that sets those starts with `:root, [data-theme]`.

Light or dark follows the system. `data-theme="light"` or `"dark"` on `<html>`, or on a part of the page, says otherwise. Check that text can still be read on your colors.

## Inside a shadow root

A page's stylesheet doesn't reach in there, but tokens do. `useStyles(root)` brings the rest.

## With React

React 19 or later uses the elements as they are: `<ui-composer busy={busy} onui-send={(e) => send(e.detail.text)}>`. Load `palette.js` once. For types, add `import type {} from "@phantamorphism/palette/react"`.

## Browsers

Safari 17.5, Chrome 123, Firefox 125, or later: the first with `light-dark()` and popovers. The app Cell is as new as the Safari on that Mac.

