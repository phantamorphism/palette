# What changed

## 0.2.4

Additions that projects asked for. Nothing looks or works differently, and no name went.

| | |
|---|---|
| `icon.js`, `tabs.js` | `ui-icon` and `ui-tabs` alone, for a page with no room for `palette.js` |
| `.ui-tokens` | all of the tokens on one part of a page, or in a shadow root |
| `--ui-size-large`, `.ui-large` | 20px, between a title and the head of a page |
| `--ui-stroke` | how thick the lines of an icon are |
| `gear`, `shop` | two more icons. If you added one under that name with `defineIcons()`, yours stays |
| `flush` on `ui-shell` | the main part runs up to the edges |
| `fold="peek"` on `ui-shell` | the folded side comes out from its edge while somebody is there |
| `--ui-side-over` | on a `ui-shell`, how wide its side is on a phone: `100%` for all of it |
| `scrolled` on `ui-shell` | `data-scrolled` as a property, to set when what scrolls is in a frame |

And one mistake: in a `ui-shell` that lies in another, a button with `data-ui-fold` folded both. It folds its own now.

## 0.2.3

New pieces that projects asked for. Nothing that was there looks or works differently, and no name went.

| New | |
|---|---|
| `<ui-select>` around a `select`, `data-ui-note` on an `option` | a select whose choices say more than their name |
| `for`, `align` and `button` on `<ui-panel>` | a small panel that opens from a button |
| `slot="tabs"` in a `<ui-panel>` | tabs in its head, in place of the title. Their parts lie in the panel |
| `<button>` in a `.ui-segmented` | buttons in one, each for something that it does |
| `.ui-tools` | a few buttons that float over a drawing |
| `more` for `find()` | the next rows, when the end of the list comes near |
| `color` on `<ui-avatar>` | a color that somebody chose, in place of the one for the name |

## 0.2.2

Mistakes that projects found while using it. Nothing looks different, and no name went.

- **A menu keeps to its button** when the window changes its size, or when something else moves the button. It used to stay behind, with an error on the console.
- **A menu forgets the letters** that were typed to find something once it closes, or once an arrow, Home or End moves on.
- **A menu finds its button whenever that comes**: after the menu, with an `id` that is set later, or as a new button in place of the old one. A button that you gave it with `menu.button = …` stays.
- **`hidden` hides** a `ui-field` and a `ui-tabs`, and what lies in a menu, a dialog, a composer, a message, a card, a row, a `ui-check` or a `ui-segmented`. If something of yours was `hidden` and showed all the same, it is gone now.
- **A toast that came in a dialog stays** when that dialog closes or is taken away, for as long as it would have.
- **The letters can be reached by name** in a project that installs the package: `@phantamorphism/palette/fonts/Geist.woff2`, and the same for `GeistMono` and `GeistSerif`.

## 0.2.0

A new look, drawn from the Artifacts viewer, and a few new pieces. **No token, class, element, attribute, event or function was renamed or taken away**, so a page that uses 0.1.0 goes on working. It will look different.

### New names

| Tokens | |
|---|---|
| `--ui-agent` | the agent's color, for its face and its marks, never for words |
| `--ui-faint`, `--ui-mark` | quieter than `--ui-soft`: for small words, and for drawings |
| `--ui-font-head`, `--ui-weight-head` | the head of a document |
| `--ui-size-read`, `--ui-size-field` | text to read, and the height of a field |
| `--ui-round-button` | the corners of buttons, apart from those of fields and rows |
| `--ui-shadow-sheet` | what lies on the page, where `--ui-shadow` is what floats over it |
| `--ui-time-move`, `--ui-ease` | how something big moves |

| Pieces | |
|---|---|
| `find()` | a field with the rows that match, on a button or a key |
| `data-ui-tip`, `data-ui-keys` | the name of a button that is only a drawing |
| `.ui-ask` | the quiet bar at the foot of a page that opens the chat |
| `.ui-changed`, `.ui-pen` | what somebody changed in a text, and the name of who writes there now |
| `.ui-label`, `.ui-faint` | a label over rows, and faint words |
| `data-scrolled` | on a `ui-shell` while its main part is scrolled down |
| `fonts.css` | its own letters, if you load it |

### Same name, something else now

| | Before | Now |
|---|---|---|
| `--ui-accent` | blue | ink: almost black, or almost white in the dark |
| `--ui-button` | the color of a field | transparent |
| `--ui-size-control` | 34px | 28px for a mouse, still 44px for a finger. Fields have `--ui-size-field` |
| `--ui-size-text`, `-small`, `-title`, `-head` | 14, 12.5, 16, 22 | 13, 12, 14, 34. On a phone 15 and 13 for the first two |
| `--ui-size-icon` | 18px | 16px, and 20px for a finger |
| `--ui-line` | a solid color | see-through, so it works on every ground |
| `--ui-side` | 264px | 248px |
| `pills` on `ui-tabs` | round tabs | does nothing: all tabs are round |
| `ui-shell` | parts side by side with lines | the main part is a sheet on the ground |
| `.ui-toast` | dark | raised, in the colors of the page |
| `.ui-bar` | always has a line under it | has one once the page under it is scrolled |
| the tick in a menu | before the name | after it |

If a page of yours used `--ui-accent` itself to color something, look at that place again.
