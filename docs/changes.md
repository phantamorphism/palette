# What changed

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
