# What was there before

The interface pieces of artifacts, System models and Cell, read on 31 December 2026, and what this library takes from each.

| Project | Read at | Where |
|---|---|---|
| artifacts | `4a3c6e2` | `src/web` |
| System models | `d551a6a` | `packages/viewer`, `packages/library/src/view.css` |
| Cell (`workerd-desktop`) | `cd2ef90` | `crates/manager/ui` |

## The pieces

| Piece | artifacts | System models | Cell | Here |
|---|---|---|---|---|
| Side, main and panel | `#list`, `#stage`, `#panel` | `#edit`, `#view`, `#details` | `#side`, `main` | `<ui-shell>` |
| Fold the side away | gone, and remembered | hidden with a button | a strip of icons, and remembered | `<ui-shell fold>` |
| Bar with a title and tools | `.bar` | `header` | `#bar`, `.bar` | `.ui-bar` |
| Button | normal, `.main`, pressed | `.tool`, `.go`, `.warn` | normal, `.main`, `.plain` | `.ui-button` |
| Button with only a drawing | `#fold`, `⋯`, `‹` | none | `.glyph` | `.ui-button.icon` |
| Icons | paths, 24 units, line 1.6 | its own set, filled | masks, 18 units, line 1.5 | `<ui-icon>` |
| Field with a label | `label` and `input` apart | `#text` only | `field()` | `<ui-field>` |
| One of a few | radios in a `fieldset` | none | `.kinds` | `.ui-segmented` |
| Tabs | none | none | `.tabs`, `.strip` | `<ui-tabs>` |
| Rows to pick from | `#list a`, `.history` | `#tabs button`, `.row` | `#side nav button` | `.ui-list`, `.ui-item` |
| Rows in groups that open | `.folder` | headings | indented | `.ui-group` |
| Menu | none, eight buttons in a bar | `#tabs`, by hand | none | `<ui-menu>` |
| Dialog | none, uses the panel | none, "Press again to remove" | `ask()`, `folderForm()` | `.ui-dialog`, `ask()` |
| Side panel with a title | `fillPanel()` | `aside` | none | `<ui-panel>` |
| Message that goes away | `toast()` | `#says` | none | `toast()` |
| Message that stays | `.notice` | `#says` | `.problem`, `.save` | `.ui-notice` |
| Nothing here yet | `.home`, `.hint` | none | `.empty` | `.ui-empty` |
| Small label with a mark | `.chip` | `.ty` | `.dot` | `.ui-chip`, `.ui-dot` |
| Face for a person or app | color from the name | none | `.art`, letter and color from the name | `<ui-avatar>` |
| Card | none | none | `.card` | `.ui-card` |
| Names with values | none | `dl` | `dl`, `.facts` | `.ui-facts` |
| Table | none | none | `table` | `.ui-table` |
| Text that follows its end | `.talk` | none | `.log` | `<ui-log>` |
| Something said | `.mine`, `.theirs`, `.doing` | none | none | `.ui-message`, `.ui-working` |
| Box to write a message in | `.write` | none | none | `<ui-composer>` |
| Function that makes an element | `h()`, sets properties | text put together | `h()`, sets attributes | `h()` |

Left where they are, because only one project has them: the drawing, its key and zoom in System models, dropping a file on the page, the picture of merging two drafts, and Cell's rows of settings.

## What they share

- Plain elements, plain CSS and custom properties. No framework.
- The same few roles for color under other names: page, side, line, text, softer text, accent.
- Light and dark from the system. artifacts and System models can also be told which.
- One strong button in a group, and the rest quiet.
- Text goes in as text, never as markup.
- A ring on whatever has the keyboard, and no movement for people who ask for less.

## Where they differ

| | artifacts | System models | Cell |
|---|---|---|---|
| Text | 15px | 16px | 13px |
| Height of a control | 36px, 44px when narrow | 40 to 48px | 31px |
| Corners | 7px | 10 to 14px | 6px |
| Letters | the system's | Schibsted Grotesk, JetBrains Mono | the system's |
| Edge of a control | a line | none, a fill | a line |
| Accent | navy | the text color, with seven bright hues for types | blue |
| Dark | `light-dark()` | a media query and an attribute | `light-dark()` |
| Page | white and cool grays | warm gray, with white on top | white and plain grays |

None of these is a difference in what a piece does. So each one is a token, and `looks/` holds the values that give each project's own look.

## What was missing in all three

- Edges of fields are fainter than the 3:1 that WCAG asks for (1.3:1 to 1.4:1 in artifacts and Cell).
- Tabs in Cell say they are tabs but don't answer to the arrow keys.
- The list of documents in System models opens like a menu but has no keys of its own.
- A hint or a mistake isn't tied to its field, so a screen reader doesn't say it.
