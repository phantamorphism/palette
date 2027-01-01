# The Artifacts viewer, drawn again

One real screen, made before the library is changed. Palette takes its tokens and pieces from here once the screen is liked. Nothing outside this folder has changed.

Serve this folder and open it (`npx http-server viewer`, or anything that serves files). There is no build. `node viewer/publish.mjs out.html` puts it all in one file.

## The idea

The document is the only sheet of paper. The list, the chat and the history lie on a dimmer ground around it, and the sheet draws back to show them.

The frame is grey. Color means that somebody is there: you are blue, Claude is orange, and everybody else has their own. A color never says "button".

## What Palette should take

**Tokens** (`tokens.css`)

- The three surfaces `--ground`, `--paper` and `--raised`, in place of one background and a border. This does most of the work.
- Four inks: `--ink`, `--ink-2`, `--ink-3` for words, `--mark` for drawings that hold no words.
- `--hover`, `--press` and `--picked` as see-through greys, so they work on any surface.
- `--solid` for the one main button of a view, in ink and not in a brand color.
- A color for each person (`--who`, `--who-text`, `--who-wash`, `--who-mark`), set by a class on whatever belongs to them.
- 13px for the frame and 16px for the document. A title face, for document titles only.
- One easing, and three lengths: 160ms in, 100ms out, 320ms for something large that moves.

**Pieces that Palette has, and that change**

- Shell: an inset sheet on a ground, with panels that lie under it.
- Menu, dialog, tabs, toast: the raised surface and its shadow, round tabs without a line.
- Avatar: people are round, an agent is its own mark (`ai.js`).
- Composer: the same piece is a small bar under the document and the field in the chat.
- Buttons and icon buttons: no edges until the pointer is there, 28px (40px on a phone).

**Pieces that are new**

- List row with an icon, a name and an age, which nests.
- Search that also does things (Cmd or Ctrl K).
- Margin lines: who changed which part, fading over three days. Press one to see that change.
- Marked changes, in the color of whoever made them.
- A live pen: the name of whoever is typing, where they type.
- The agent's mark, with its five states.
- Outline ticks that open into headings.
- Tooltips that name the key.

**What stays in Artifacts:** the sheet, slides, diagram and table themselves, drafts and merging.

## Where things come from

| What | From | Licence | Notice |
|---|---|---|---|
| Color scales | Radix Colors 3 | MIT | `licenses/radix-colors.txt` |
| Type sizes, spacing, corners, easing, the timing of menus | Radix Themes 3.3 | MIT | `licenses/radix-themes.txt` |
| Icons, redrawn | Phosphor | MIT | `licenses/phosphor-icons.txt` |
| Geist, Geist Mono, Geist Serif, cut down to the signs used | Vercel | OFL 1.1 | `licenses/geist.txt` |
| The agent's mark | ours | | |
| Sample documents | Artifacts | ours | |

Linear is followed in its habits only: a list dimmer than the content, an inset sheet, few lines, quiet icons, search that does things, a floating field to ask. None of its code, icons, logo or screens is here. Adobe Spectrum and GitHub Primer were read for how editors and documents are laid out, and nothing was taken from them.

## The icons

**The agent's mark isn't chosen yet.** What is drawn here is a candidate that stands in, and Palette has no mark of its own: its agents show a letter. Don't take one over from here until a choice is written down in this place.

The candidate is ours: a speech bubble with three round corners and one sharp one, the shape of the flag that carries its name where it types. Its eyes are that shape again. Only the eyes move: waiting it blinks, thinking it looks up, writing it follows the line, done it is glad, not connected they are shut. With reduced motion each state is a still. The menu under "You" also has the other candidate, the same bubble turned round into a letter a.

**Everything else** keeps the drawing that people know, redrawn on 16 by 16 in lines of one thickness. What holds something has the mark's corner: sharp at the bottom left, round elsewhere. One drawing has one meaning and the other way round, so a few changed what they show: a new document was a pencil, an app was a tick box, comparing was a plus and minus, following the device was a striped circle.

Left out because they come too close to somebody: two tall oval eyes (Phantom), a comma (Vodafone), a square with eyes (Claude's own mascot), quotation marks as eyes (Google Hangouts). This was judged by eye. Nobody has searched the trademark registers.

## What is pretend

Claude only knows a few prepared changes for each document. People, times and histories are made up. Nothing is saved: loading the page again brings everything back.

## Not checked

Safari, Firefox, a real phone, a screen reader. In Chromium: light and dark, 390 to 1920 wide, keyboard, reduced motion, and axe without findings.
