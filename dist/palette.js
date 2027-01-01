/*! Palette 0.2.4. MIT licence. Copyright (c) 2026 phantamorphism */
/** The stylesheet, for useStyles(). */
const CSS_TEXT = "/* The tokens. Every other file uses these and holds no color, size or font of its own.\n   To give a project its own look, set the ones that differ after this file: see looks/.\n   Colors, type sizes, spacing, corners, easing and shadows follow Radix Colors 3 and Radix Themes 3.3, both MIT,\n   Copyright (c) 2021 Radix and Copyright (c) 2023 WorkOS: the whole notices are in licenses/.\n   Some colors are a little darker than there, so that the contrast in test/tokens.test.js holds. */\n:root { color-scheme: light dark }\n/* All of them again on a part of the page, or on the element that a shadow root hangs on: class=\"ui-tokens\". What the page\n   sets stops there. Such a part is light or dark as the page around it is, or as its own data-theme says. */\n:root, .ui-tokens, :host(:where(.ui-tokens)) {\n  /* Color: what things stand on */\n  --ui-page: light-dark(#ffffff, #1c1c1a); /* The sheet: what somebody came to read or work on */\n  --ui-surface: light-dark(#f4f3f1, #10100f); /* The ground under the sheet, with the side and the panels on it */\n  --ui-field: light-dark(#ffffff, #282826); /* Raised over both: a menu, a dialog, and the inside of a field */\n\n  /* Color: text and lines */\n  --ui-text: light-dark(#21201c, #eeeeec); /* Text */\n  --ui-soft: light-dark(#5f5f5a, #b5b3ad); /* Text that matters less, and buttons without an edge */\n  --ui-faint: light-dark(#696863, #9b9992); /* The faintest that still reads: times, hints, labels over a list. Not on what is picked */\n  --ui-mark: light-dark(#8a8983, #7f7d76); /* Drawings beside words, never words */\n  --ui-line: light-dark(#1f150019, #fefef31b); /* A line between things */\n  --ui-edge: light-dark(#8a8983, #7f7d76); /* The edge of a field. At least 3:1 on what is around it */\n\n  /* Color: meaning */\n  --ui-accent: light-dark(#21201c, #eeeeec); /* The one strong button, and what is chosen. Ink, since a color means somebody */\n  --ui-on-accent: light-dark(#ffffff, #111110); /* Text on the accent */\n  --ui-focus: light-dark(#3e63dd, #6e8bf0); /* You: the ring on what has the keyboard, the caret, and what you select */\n  --ui-agent: light-dark(#f76b15, #f76b15); /* An agent: its mark, and what it is doing. Never words */\n  --ui-ok: light-dark(#208368, #1fd8a4); /* It works, it runs, it is done */\n  --ui-wait: light-dark(#ab6400, #ffca16); /* It takes a while, or needs a look */\n  --ui-bad: light-dark(#c62a2f, #ff9592); /* It failed, or it takes something away */\n  --ui-shade: light-dark(rgb(33 32 28 / .14), rgb(0 0 0 / .5)); /* Over the page, behind a dialog */\n\n  /* Color: telling people, agents and kinds apart. colorOf(name) picks one */\n  --ui-who-1: light-dark(#953ea3, #e796f3);\n  --ui-who-2: light-dark(#3a5bc7, #9eb1ff);\n  --ui-who-3: light-dark(#ad4200, #ffa057);\n  --ui-who-4: light-dark(#6550b9, #baa7ff);\n  --ui-who-5: light-dark(#0e6d85, #4ccce6);\n  --ui-who-6: light-dark(#935600, #ffca16);\n  --ui-who-7: light-dark(#bc1b5c, #ff92ad);\n  --ui-who-8: light-dark(#1c725b, #1fd8a4);\n\n  /* Letters */\n  --ui-font: \"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif; /* Everything that isn't code. fonts.css loads Geist, and without it the system's own stands in */\n  --ui-font-head: \"Geist Serif\", \"Iowan Old Style\", Charter, Georgia, serif; /* The title of a page or a document, and nothing else */\n  --ui-mono: \"Geist Mono\", ui-monospace, \"SF Mono\", Menlo, \"DejaVu Sans Mono\", monospace; /* Code, paths and logs */\n  --ui-size-small: 12px; /* Hints, times and counts */\n  --ui-size-text: 13px; /* Text and controls of the frame */\n  --ui-size-read: 14px; /* What people read: messages, prose, what is typed. A document sets it to 16px or more */\n  --ui-size-title: 14px; /* The title of a panel, a dialog or a section */\n  --ui-size-large: 20px; /* The title of a part of a long page, or a number that stands alone. Between a title and the head of a page */\n  --ui-size-head: 34px; /* The title of a page */\n  --ui-leading: 1.5; /* Height of a line of text */\n  --ui-weight-control: 500; /* Text on a button */\n  --ui-weight-strong: 600; /* Names and titles */\n  --ui-weight-head: 400; /* The title of a page */\n\n  /* Sizes */\n  --ui-size-control: 28px; /* Height of a button or a row with a mouse */\n  --ui-size-field: 34px; /* Height of a field, and of the buttons that answer a form or a dialog */\n  --ui-size-touch: 44px; /* Both with a finger */\n  --ui-size-icon: 16px; /* An icon */\n  --ui-stroke: 1.7; /* How thick its lines are, on its own field of 24 by 24. Thinner suits a large one */\n  --ui-space-1: 4px; /* Inside one thing */\n  --ui-space-2: 8px; /* Between things that belong together, and around the sheet */\n  --ui-space-3: 12px;\n  --ui-space-4: 16px; /* Around the content of a panel or a card */\n  --ui-space-5: 24px; /* Between sections */\n  --ui-space-6: 32px;\n  --ui-side: 248px; /* Width of the side of a shell */\n  --ui-panel: 360px; /* Width of a panel */\n\n  /* Shape and movement */\n  --ui-round-small: 6px; /* Corners of a mark or a row in a menu */\n  --ui-round: 8px; /* Corners of a field or a row */\n  --ui-round-card: 12px; /* Corners of the sheet, a card, a menu, a dialog or a message */\n  --ui-round-button: 99px; /* Corners of a button, a tab or a chip */\n  --ui-shadow: 0 0 0 1px light-dark(#1f18001f, #fffaed24), 0 12px 40px light-dark(#0000001f, #00000080), 0 8px 24px -12px light-dark(#1f180030, #00000080); /* Around and under what floats over the page */\n  --ui-shadow-sheet: 0 0 0 1px light-dark(#1f180018, #fffaed17), 0 1px 2px light-dark(#0000000a, #00000033); /* Around what lies on the ground: the sheet, a card */\n  --ui-time: .16s; /* How long a change of color takes, or something small that comes. 0s for people who ask for less movement */\n  --ui-time-move: .32s; /* How long something large takes to move */\n  --ui-ease: cubic-bezier(.16, 1, .3, 1); /* How it moves: at once, and then it settles */\n}\n/* On a phone everything is read from closer by, and pressed with a finger. A look that sets these keeps its own. */\n@media (pointer: coarse) { :root, .ui-tokens, :host(:where(.ui-tokens)) { --ui-size-text: 15px; --ui-size-read: 16px; --ui-size-small: 13px; --ui-size-icon: 20px } }\n@media (prefers-reduced-motion: reduce) { :root, .ui-tokens, :host(:where(.ui-tokens)) { --ui-time: 0s; --ui-time-move: 0s } }\n\n/* Light or dark, whatever the system says. On <html>, or on any part of a page. */\n[data-theme=light], :host(.ui-tokens[data-theme=light]) { color-scheme: light }\n[data-theme=dark], :host(.ui-tokens[data-theme=dark]) { color-scheme: dark }\n\n/* Worked out from the ones above, again wherever the theme changes. */\n:root, [data-theme], .ui-tokens, :host(:where(.ui-tokens)) {\n  --ui-button: transparent; /* Inside a button */\n  --ui-button-edge: color-mix(in srgb, var(--ui-text) 17%, transparent); /* The edge of a button */\n  --ui-hover: color-mix(in srgb, var(--ui-text) 5%, transparent); /* Over what is there, under the mouse */\n  --ui-picked: color-mix(in srgb, var(--ui-text) 9%, transparent); /* Over what is there, when it is the one */\n}\n\n/* The looks of everything. One class each, so a page's own class can change any of it, and nothing here touches\n   an element that has none of these classes. */\n\n/* Put on <body>, or around any part of a page. */\n.ui { background: var(--ui-page); color: var(--ui-text); font: var(--ui-size-text)/var(--ui-leading) var(--ui-font); -webkit-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; accent-color: var(--ui-accent); caret-color: var(--ui-focus) }\nbody.ui { margin: 0 }\n:where(.ui) ::selection { background: color-mix(in srgb, var(--ui-focus) 24%, transparent) }\n:where(.ui, .ui *, [class*=\"ui-\"], [class*=\"ui-\"] *) { box-sizing: border-box }\n[class*=\"ui-\"][hidden], :is(ui-field, ui-tabs, ui-select)[hidden], ui-shell [hidden] { display: none }\n/* These lay out what has no class of its own, and hidden still means hidden there. */\n:is(ui-menu, ui-composer, .ui-check, .ui-segmented, .ui-tools, .ui-item-text, .ui-message, .ui-dialog) [hidden], .ui-card [hidden][hidden] { display: none }\n:where(.ui, [class*=\"ui-\"]) :focus-visible, [class*=\"ui-\"]:focus-visible { outline: 2px solid var(--ui-focus); outline-offset: 1px }\n/* Read out and not shown. */\n.ui-unseen { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap }\n\n/* ---- Text ---- */\n.ui-head, .ui-title { margin: 0; overflow-wrap: anywhere }\n.ui-head { font: var(--ui-weight-head) var(--ui-size-head)/1.12 var(--ui-font-head); letter-spacing: -.02em; text-wrap: balance } .ui-title { font-weight: var(--ui-weight-strong); font-size: var(--ui-size-title); line-height: 1.4; letter-spacing: -.01em }\n.ui-large { margin: 0; font-weight: var(--ui-weight-strong); font-size: var(--ui-size-large); line-height: 1.3; letter-spacing: -.016em; overflow-wrap: anywhere; text-wrap: balance }\n.ui-soft { color: var(--ui-soft) } .ui-faint { color: var(--ui-faint) } .ui-small { font-size: var(--ui-size-small) } .ui-bad { color: var(--ui-bad) }\n/* Over a few rows: what they have in common. */\n.ui-label { margin: 0; padding: 5px 8px; color: var(--ui-faint); font-size: var(--ui-size-small); font-weight: var(--ui-weight-control) }\n.ui-mono { font-family: var(--ui-mono); font-size: .93em }\n.ui-link { color: inherit; text-decoration-color: var(--ui-mark); text-underline-offset: 3px } .ui-link:hover { text-decoration-color: currentColor }\n/* Text that came as paragraphs, lists and code: an answer, a description, a document. */\n.ui-prose { font-size: var(--ui-size-read); line-height: 1.6; overflow-wrap: anywhere; text-wrap: pretty }\n.ui-prose > :first-child { margin-top: 0 } .ui-prose > :last-child { margin-bottom: 0 }\n.ui-prose :is(p, ul, ol, pre, blockquote, table) { margin: 0 0 .85em } .ui-prose :is(ul, ol) { padding-inline-start: 1.5em } .ui-prose li { margin: .3em 0 } .ui-prose li::marker { color: var(--ui-mark) } .ui-prose ol > li::marker { color: var(--ui-faint); font-size: .88em }\n.ui-prose :is(h1, h2, h3, h4) { margin: 1.9em 0 .4em; font-size: 1.28em; font-weight: var(--ui-weight-strong); line-height: 1.35; letter-spacing: -.016em; text-wrap: balance } .ui-prose :is(h3, h4) { margin-top: 1.6em; font-size: 1em }\n.ui-prose strong { font-weight: var(--ui-weight-strong) }\n.ui-prose blockquote { padding-inline-start: var(--ui-space-3); border-inline-start: 2px solid var(--ui-line); color: var(--ui-soft) }\n.ui-prose a { color: inherit; text-decoration-color: var(--ui-mark); text-underline-offset: 3px } .ui-prose a:hover { text-decoration-color: currentColor }\n.ui-prose code, .ui-code { font-family: var(--ui-mono); font-size: .875em } .ui-prose :not(pre) > code { padding: .15em .35em; border-radius: 4px; background: var(--ui-hover) }\n.ui-prose pre, .ui-code { padding: 14px var(--ui-space-4); border-radius: var(--ui-round); background: color-mix(in srgb, var(--ui-text) 3%, transparent); box-shadow: inset 0 0 0 1px var(--ui-line); overflow: auto; line-height: 1.6; tab-size: 2 } .ui-prose pre code { font-size: 1em }\n.ui-code { margin: 0; white-space: pre }\n.ui-key { display: inline-block; min-width: 1.7em; padding: 0 .45em; border-radius: 4px; background: var(--ui-hover); color: var(--ui-soft); font: var(--ui-weight-control) 11px/1.65 var(--ui-font); text-align: center; white-space: nowrap }\n\n/* ---- Who did what ---- */\n/* Put the color of whoever it was on it: style=\"--who: …\", with colorOf(name), or var(--ui-who-3) for an agent, which goes with its mark. */\n.ui-changed ins { margin: 0 -2px; padding: 1px 2px; border-radius: 3px; background: color-mix(in srgb, var(--who, var(--ui-mark)) 20%, transparent); text-decoration: none; box-decoration-break: clone; -webkit-box-decoration-break: clone }\n.ui-changed del { color: var(--ui-faint); text-decoration-color: var(--ui-mark) }\n/* Where somebody is typing right now: <span class=\"ui-pen\" data-name=\"Ada\">. Its flag is the shape that an agent's mark has. */\n.ui-pen { position: relative; display: inline-block; width: 2px; height: 1.15em; margin-inline: 1px; border-radius: 1px; background: var(--who, var(--ui-mark)); vertical-align: -.2em }\n.ui-pen::after { content: attr(data-name); position: absolute; inset: auto auto 100% -1px; padding: 0 5px; border-radius: 4px 4px 4px 0; background: var(--who, var(--ui-soft)); color: var(--ui-page); font: var(--ui-weight-strong) 11px/17px var(--ui-font); letter-spacing: 0; white-space: nowrap }\n\n/* ---- Laying out ---- */\n.ui-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2) }\n.ui-stack { display: grid; gap: var(--ui-space-3); align-content: start } .ui-stack > * { min-width: 0 }\n.ui-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(236px, 100%), 1fr)); gap: var(--ui-space-3) }\n/* Across the top: a title, then what you can do. Inside a shell it gets its line when what is under it has moved. */\n.ui-bar { --ui-size-field: var(--ui-size-control); position: relative; z-index: 1; display: flex; align-items: center; gap: var(--ui-space-1); min-height: calc(var(--ui-size-control) + 16px); padding: 0 var(--ui-space-2) 0 var(--ui-space-4) } .ui-bar:has(> [data-ui-fold]:first-child) { padding-inline-start: var(--ui-space-2) }\n.ui-bar::after { content: \"\"; position: absolute; inset: auto 0 0; height: 1px; background: var(--ui-line) } ui-shell:not([data-scrolled]) .ui-bar::after { opacity: 0 } ui-shell .ui-bar::after { transition: opacity var(--ui-time) }\n.ui-bar > .ui-title, .ui-grow { flex: 1; min-width: 0 } .ui-bar > .ui-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap }\n.ui-bar > .ui-title { flex-basis: 90px; font-size: var(--ui-size-text); font-weight: var(--ui-weight-control); letter-spacing: 0 } .ui-bar > .ui-input { flex: 0 1 auto; min-width: 60px }\n\n/* ---- Buttons ---- */\n.ui-button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: none; min-height: var(--ui-size-control); margin: 0; padding: 0 12px; border: 1px solid var(--ui-button-edge); border-radius: var(--ui-round-button);\n  background: var(--ui-button); color: var(--ui-text); font: var(--ui-weight-control) var(--ui-size-text)/1.25 var(--ui-font); text-decoration: none; white-space: nowrap; cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; transition: background-color var(--ui-time), border-color var(--ui-time), color var(--ui-time) }\n.ui-button:hover { background: linear-gradient(var(--ui-hover) 0 0) var(--ui-button) } .ui-button:active { background: linear-gradient(var(--ui-picked) 0 0) var(--ui-button) }\n.ui-button:where(:not(.ui-main)):where([aria-pressed=true], [aria-expanded=true]:not([data-ui-fold])) { background: linear-gradient(var(--ui-picked) 0 0) var(--ui-button) }\n.ui-button.ui-main { background: var(--ui-accent); border-color: var(--ui-accent); color: var(--ui-on-accent) }\n.ui-button.ui-main:is(:hover, [aria-pressed=true]) { background: color-mix(in srgb, var(--ui-accent) 88%, var(--ui-page)) }\n.ui-button.ui-danger { color: var(--ui-bad) }\n.ui-button.ui-main.ui-danger { background: var(--ui-bad); border-color: var(--ui-bad); color: var(--ui-page) } .ui-button.ui-main.ui-danger:hover { background: color-mix(in srgb, var(--ui-bad) 88%, var(--ui-text)) }\n.ui-button.ui-plain { background: none; border-color: transparent; color: var(--ui-soft); padding: 0 9px }\n.ui-button.ui-plain.ui-danger { color: var(--ui-bad) }\n.ui-button.ui-plain:hover { background: var(--ui-hover); color: var(--ui-text) } .ui-button.ui-plain.ui-danger:hover { color: var(--ui-bad) }\n.ui-button.ui-plain:where([aria-pressed=true], [aria-expanded=true]:not([data-ui-fold])) { background: var(--ui-picked); color: var(--ui-text) }\n.ui-button.ui-only { width: var(--ui-size-control); padding: 0 }\n.ui-button:is(:disabled, [aria-disabled=true]) { opacity: .45; cursor: default }\n.ui-button[aria-busy=true]::before { content: \"\"; width: 1em; height: 1em; border: 1.5px solid; border-inline-end-color: transparent; border-radius: 50%; animation: ui-turn .8s linear infinite }\n@keyframes ui-turn { to { transform: rotate(1turn) } }\n\n/* The bar under a document that leads to the chat: a button that looks like the field it turns into. */\n.ui-ask { display: flex; align-items: center; gap: 9px; width: min(340px, 100%); min-height: max(40px, var(--ui-size-control)); margin: 0; padding: 0 11px; border: 0; border-radius: 99px; background: var(--ui-field); color: var(--ui-faint); box-shadow: var(--ui-shadow); font: var(--ui-size-read)/1.4 var(--ui-font); text-align: start; cursor: text; -webkit-tap-highlight-color: transparent; transition: color var(--ui-time) }\n.ui-ask:hover { color: var(--ui-soft) } .ui-ask > span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap } @media (pointer: coarse) { .ui-ask > kbd { display: none } }\n\n/* ---- Fields ---- */\n.ui-input { display: block; width: 100%; min-width: 0; min-height: var(--ui-size-field); margin: 0; padding: 0 11px; border: 1px solid var(--ui-edge); border-radius: var(--ui-round); background-color: var(--ui-field); color: var(--ui-text); font: var(--ui-size-read)/1.35 var(--ui-font) }\n.ui-input::placeholder { color: var(--ui-faint); opacity: 1 }\n.ui-input:focus-visible { outline-offset: -1px }\n.ui-input[aria-invalid=true] { border-color: var(--ui-bad) } .ui-input:disabled { opacity: .5 }\ntextarea.ui-input { padding: 7px 11px; resize: vertical; line-height: 1.45 }\nselect.ui-input { appearance: none; -webkit-appearance: none; width: auto; max-width: 100%; padding-inline-end: 30px; cursor: pointer; text-overflow: ellipsis;\n  background-image: linear-gradient(45deg, transparent 50%, var(--ui-soft) 50%), linear-gradient(-45deg, transparent 50%, var(--ui-soft) 50%); background-size: 4px 4px; background-repeat: no-repeat; background-position: right 15px top calc(50% + 1px), right 11px top calc(50% + 1px) }\nselect.ui-input option { background: var(--ui-field); color: var(--ui-text) }\nselect.ui-input:dir(rtl) { background-position: left 11px top calc(50% + 1px), left 15px top calc(50% + 1px) }\n/* Its choices, when each has something to say under its name: see ui-select. */\n.ui-choices:not(:popover-open) { display: none } ui-field > ui-select { display: block } ui-field > ui-select > select.ui-input { width: 100% } .ui-bar > ui-select > .ui-input { font-size: var(--ui-size-text); border-radius: var(--ui-round-button) }\n.ui-choices { position: fixed; inset: auto; margin: 0; width: max-content; max-width: min(24em, calc(100vw - 16px)); padding: 4px; border: 0; border-radius: calc(var(--ui-round-small) + 4px); background: var(--ui-field); color: var(--ui-text); box-shadow: var(--ui-shadow); overflow: auto; font: var(--ui-size-text)/1.4 var(--ui-font) } .ui-choices[data-placed] { animation: ui-come var(--ui-time) var(--ui-ease) }\n.ui-choices [role=option] { display: flex; align-items: center; gap: var(--ui-space-3); min-height: calc(var(--ui-size-control) + 2px); padding: 6px 8px; border-radius: var(--ui-round-small); cursor: pointer; outline: 0 } .ui-choices [role=option]:is(:hover, :focus) { background: var(--ui-hover) } .ui-choices [role=option]:focus-visible { outline: 2px solid var(--ui-focus); outline-offset: -2px }\n.ui-choices [role=option] > span { flex: 1; min-width: 0; font-weight: var(--ui-weight-control); overflow-wrap: anywhere } .ui-choices small { display: block; margin-top: 1px; color: var(--ui-soft); font-size: var(--ui-size-small); font-weight: 400; text-wrap: pretty }\n.ui-choices [role=option]::after { content: \"\"; flex: none; width: 9px; height: 5px; margin: -4px 3px 0 0; transform: rotate(-45deg) } .ui-choices [aria-selected=true]::after { border: solid currentColor; border-width: 0 0 1.5px 1.5px } .ui-choices [aria-disabled=true] { opacity: .45; cursor: default }\n.ui-choices [role=group]::before { content: attr(aria-label); display: block; padding: 6px 8px 4px; color: var(--ui-faint); font-size: var(--ui-size-small) }\ninput[type=search].ui-input { appearance: none; -webkit-appearance: none } .ui-input.ui-mono { font-family: var(--ui-mono) } .ui-bar > .ui-input { font-size: var(--ui-size-text); border-radius: var(--ui-round-button) }\nui-field { display: grid; gap: 5px; min-width: 0; align-content: start }\nui-field > label { font-weight: var(--ui-weight-control); font-size: var(--ui-size-text) } ui-field > small { color: var(--ui-faint); font-size: var(--ui-size-small) } ui-field > select.ui-input { width: 100% }\nui-field > [data-ui-error] { margin: 0; color: var(--ui-bad); font-size: var(--ui-size-small) }\n.ui-check { display: flex; align-items: flex-start; gap: 9px; padding: 5px 0; cursor: pointer } .ui-check small { display: block; color: var(--ui-faint); font-size: var(--ui-size-small) }\n.ui-check > input { appearance: none; -webkit-appearance: none; flex: none; display: grid; place-items: center; width: 16px; height: 16px; margin: calc((1em * var(--ui-leading) - 16px) / 2) 0 0; border: 1px solid var(--ui-edge); border-radius: 5px; background: var(--ui-field); cursor: inherit; transition: background-color var(--ui-time) } .ui-check > input[type=radio] { border-radius: 50% }\n.ui-check > input:checked, .ui-check > input:indeterminate { background: var(--ui-accent); border-color: var(--ui-accent) } .ui-check > input:disabled { opacity: .45 }\n.ui-check > input:checked::after { content: \"\"; width: 8px; height: 4px; border: solid var(--ui-on-accent); border-width: 0 0 1.5px 1.5px; transform: translateY(-1px) rotate(-45deg) } .ui-check > input[type=radio]:checked::after { width: 6px; height: 6px; border: 0; border-radius: 50%; background: var(--ui-on-accent); transform: none } .ui-check > input:indeterminate::after { content: \"\"; width: 8px; height: 1.5px; background: var(--ui-on-accent) }\n.ui-group-of { min-width: 0; margin: 0; padding: 0; border: 0 } .ui-group-of > legend { padding: 0 0 var(--ui-space-1); font-weight: var(--ui-weight-control) }\n/* One of a few, all in sight. Radio buttons inside, so arrows, forms and screen readers know what it is. */\n.ui-segmented { display: inline-flex; min-width: 0; margin: 0; padding: 2px; border: 0; border-radius: var(--ui-round-button); background: var(--ui-picked) }\n.ui-segmented > label { position: relative; display: grid; place-items: center; min-height: calc(var(--ui-size-control) - 2px); padding: 0 12px; border-radius: var(--ui-round-button); color: var(--ui-text); font-weight: var(--ui-weight-control); cursor: pointer; white-space: nowrap }\n.ui-segmented input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer }\n.ui-segmented > label:has(:checked) { background: var(--ui-field); box-shadow: 0 0 0 1px var(--ui-edge) } .ui-segmented > label:has(:focus-visible) { outline: 2px solid var(--ui-focus); outline-offset: 1px }\n/* The same with buttons in it: each does something, and more than one can stay down. */\n.ui-segmented > button { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: none; min-height: calc(var(--ui-size-control) - 2px); margin: 0; padding: 0 12px; border: 0; border-radius: var(--ui-round-button); background: none; color: var(--ui-text); font: var(--ui-weight-control) var(--ui-size-text)/1.25 var(--ui-font); white-space: nowrap; cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; transition: background-color var(--ui-time) }\n.ui-segmented > button.ui-only { width: calc(var(--ui-size-control) + 4px); padding: 0 } .ui-segmented > button:hover { background: var(--ui-hover) } .ui-segmented > button:active { background: var(--ui-picked) } .ui-segmented > button:disabled { background: none; color: var(--ui-mark); cursor: default }\n.ui-segmented > button[aria-pressed=true] { background: var(--ui-field); box-shadow: 0 0 0 1px var(--ui-edge) }\n.ui-segmented > button::after { content: \"\"; position: absolute; inset: -2px 0 } /* a finger has the whole height */\n.ui-segmented > button + button { margin-inline-start: 1px } .ui-segmented > button + button::before { content: \"\"; position: absolute; inset: 7px auto 7px -1px; width: 1px; background: var(--ui-line) } .ui-segmented > :is(button[aria-pressed=true], button:not(:disabled):hover)::before, .ui-segmented > :is(button[aria-pressed=true], button:not(:disabled):hover) + button::before { opacity: 0 }\n\n/* Buttons that float over what they work on: a drawing, a map, a picture. Where they lie is the page's. */\n.ui-tools { display: flex; align-items: center; gap: 2px; width: fit-content; max-width: calc(100% - 16px); padding: 4px; border-radius: calc(var(--ui-round-button) + 4px); background: var(--ui-field); color: var(--ui-text); box-shadow: var(--ui-shadow); font: var(--ui-size-text)/1.25 var(--ui-font); overflow-x: auto; scrollbar-width: none }\n.ui-tools > hr { flex: none; align-self: stretch; width: 1px; margin: 5px 4px; border: 0; background: var(--ui-line) } .ui-tools > .ui-button:focus-visible { outline-offset: -2px }\n\n/* ---- Rows to pick from ---- */\n.ui-list { margin: 0; padding: 0; list-style: none }\n.ui-item { display: flex; align-items: center; gap: var(--ui-space-2); width: 100%; min-height: calc(var(--ui-size-control) + 2px); margin: 0; padding: 4px 8px; border: 0; border-radius: var(--ui-round); background: none; color: var(--ui-soft); font: var(--ui-size-text)/1.4 var(--ui-font); text-align: start; text-decoration: none; cursor: pointer; -webkit-tap-highlight-color: transparent; transition: background-color var(--ui-time), color var(--ui-time) }\n.ui-item:hover { background: var(--ui-hover); color: var(--ui-text) } .ui-item:focus-visible { outline-offset: -2px }\n.ui-item[aria-current]:not([aria-current=false]) { background: var(--ui-picked); color: var(--ui-text) }\n.ui-item > ui-icon { color: var(--ui-mark) } .ui-item[aria-current]:not([aria-current=false]) > ui-icon { color: inherit }\n.ui-item-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }\n.ui-item small { color: var(--ui-faint); font-size: var(--ui-size-small); font-variant-numeric: tabular-nums } .ui-item[aria-current]:not([aria-current=false]) small { color: var(--ui-soft) } .ui-item-text > small { display: block; overflow: hidden; text-overflow: ellipsis }\n/* Rows that open and close. The arrow comes after the name. */\n.ui-group > summary { list-style: none } .ui-group > summary::-webkit-details-marker { display: none } .ui-group > summary > .ui-item-text { flex: 0 1 auto } .ui-group > summary > small { order: 2; margin-inline-start: auto }\n.ui-group > summary::after { content: \"\"; flex: none; order: 1; width: 7px; height: 5px; margin-inline-start: -2px; background: var(--ui-mark); clip-path: polygon(0 0, 100% 0, 50% 100%); transition: transform var(--ui-time) var(--ui-ease) } .ui-group:not([open]) > summary::after { transform: rotate(-90deg) } .ui-group:not([open]) > summary:dir(rtl)::after { transform: rotate(90deg) }\n.ui-group > .ui-list { padding-inline-start: var(--ui-space-4) } .ui-group + .ui-label, .ui-list + .ui-label { margin-top: var(--ui-space-4) }\n/* The side folded to a strip: what has no room is still read out. */\nui-shell[data-side=strip] [slot=side] :is(.ui-item-text, .ui-item > small, .ui-wide) { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%) }\nui-shell[data-side=strip] [slot=side] .ui-item { justify-content: center; padding: 4px 0 }\n\n/* ---- Tabs ---- */\nui-tabs { display: block; min-width: 0 }\nui-tabs > [role=tablist] { display: flex; gap: 2px; overflow-x: auto; scrollbar-width: none }\nui-tabs > [role=tablist] > button { flex: none; min-height: var(--ui-size-control); margin: 0; padding: 0 11px; border: 0; border-radius: var(--ui-round-button); background: none; color: var(--ui-soft); font: var(--ui-weight-control) var(--ui-size-text)/1.25 var(--ui-font); cursor: pointer; transition: background-color var(--ui-time), color var(--ui-time) }\nui-tabs > [role=tablist] > button:hover { background: var(--ui-hover); color: var(--ui-text) } ui-tabs > [role=tablist] > button:focus-visible { outline-offset: -2px }\nui-tabs > [role=tablist] > [aria-selected=true] { background: var(--ui-picked); color: var(--ui-text) }\nui-tabs > [data-tab] { padding-top: var(--ui-space-3) } ui-tabs > [hidden] { display: none }\n\n/* ---- Menu ---- */\n@keyframes ui-come { from { opacity: 0; transform: translateY(-4px) scale(.98) } } @keyframes ui-show { from { opacity: 0 } }\nui-menu:not(:popover-open) { display: none }\nui-menu { position: fixed; inset: auto; margin: 0; min-width: 190px; max-width: min(320px, calc(100vw - 16px)); padding: 4px; border: 0; border-radius: calc(var(--ui-round-small) + 4px); background: var(--ui-field); color: var(--ui-text); box-shadow: var(--ui-shadow); overflow: auto; font: var(--ui-size-text)/1.4 var(--ui-font) }\nui-menu:not([data-placed]) { visibility: hidden } ui-menu[data-placed] { animation: ui-come var(--ui-time) var(--ui-ease) }\nui-menu :is(button, a) { display: flex; align-items: center; gap: 9px; width: 100%; min-height: calc(var(--ui-size-control) + 2px); margin: 0; padding: 4px 8px; border: 0; border-radius: var(--ui-round-small); background: none; color: inherit; font: inherit; text-align: start; text-decoration: none; cursor: pointer }\nui-menu :is(button, a):is(:hover, :focus) { background: var(--ui-hover) } ui-menu :is(button, a):focus-visible { outline: 2px solid var(--ui-focus); outline-offset: -2px }\nui-menu :is(:disabled, [aria-disabled=true]) { opacity: .45; cursor: default } ui-menu .ui-danger { color: var(--ui-bad) } ui-menu ui-icon { color: var(--ui-mark) } ui-menu .ui-danger ui-icon { color: inherit } ui-menu small, ui-menu .ui-key { margin-inline-start: auto; color: var(--ui-soft); font-size: var(--ui-size-small) }\nui-menu [aria-checked]::after { content: \"\"; flex: none; width: 9px; height: 5px; margin: -4px 3px 0 auto; transform: rotate(-45deg) } ui-menu [aria-checked=true]::after { border: solid currentColor; border-width: 0 0 1.5px 1.5px }\nui-menu hr { margin: 4px 8px; border: 0; border-top: 1px solid var(--ui-line) }\nui-menu [role=group][aria-label]::before { content: attr(aria-label); display: block; padding: 6px 8px 4px; color: var(--ui-faint); font-size: var(--ui-size-small) }\n\n/* ---- Dialog ---- */\n.ui-dialog { --ui-size-control: var(--ui-size-field); width: min(440px, calc(100vw - 24px)); max-width: none; max-height: calc(100dvh - 24px); padding: 18px 20px 16px; border: 0; border-radius: calc(var(--ui-round-card) + 2px); background: var(--ui-field); color: var(--ui-text); box-shadow: var(--ui-shadow); font: var(--ui-size-read)/var(--ui-leading) var(--ui-font); overflow: auto }\n.ui-dialog[open] { animation: ui-come var(--ui-time) var(--ui-ease) } .ui-dialog::backdrop { background: var(--ui-shade); animation: ui-show var(--ui-time) }\n.ui-dialog form { display: grid; gap: var(--ui-space-3) } .ui-dialog .ui-title { font-size: calc(var(--ui-size-title) + 1px) } .ui-dialog p { margin: 0; color: var(--ui-soft); overflow-wrap: anywhere; text-wrap: pretty } .ui-dialog p.ui-bad { color: var(--ui-bad) } .ui-dialog p:empty { display: none }\n.ui-dialog footer { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--ui-space-2); margin-top: var(--ui-space-1) }\n/* A field over the rows that match it: see find(). It stays where it is while the rows change. */\n.ui-dialog.ui-find { width: min(560px, calc(100vw - 24px)); max-height: 72dvh; margin-top: 14dvh; padding: 0; overflow: hidden } .ui-dialog.ui-find[open] { display: flex; flex-direction: column }\n.ui-find > label { display: flex; align-items: center; flex: none; padding-inline-start: 18px; border-bottom: 1px solid var(--ui-line) } .ui-find > label > ui-icon { color: var(--ui-mark) }\n.ui-find input { flex: 1; min-width: 0; height: 52px; padding: 0 18px 0 11px; border: 0; outline: 0; background: none; color: inherit; font: 16px/1.4 var(--ui-font); letter-spacing: -.01em } .ui-find input::placeholder { color: var(--ui-faint); opacity: 1 }\n.ui-find > [role=listbox] { overflow: auto; padding: 6px } .ui-find .ui-label { padding: 8px 12px 4px } .ui-find .ui-item { min-height: calc(var(--ui-size-control) + 2px); padding: 4px 12px; gap: 10px; font-size: var(--ui-size-read); color: var(--ui-text) } .ui-find .ui-item:hover { background: none }\n.ui-find .ui-item[aria-selected=true] { background: var(--ui-picked) } .ui-find .ui-item[aria-selected=true] small { color: var(--ui-soft) } .ui-find > [aria-busy=true]::after { content: \"\"; display: block; width: 14px; height: 14px; margin: 10px auto 12px; border: 1.5px solid var(--ui-mark); border-inline-end-color: transparent; border-radius: 50%; animation: ui-turn .8s linear infinite } .ui-find mark { background: none; color: inherit; font-weight: var(--ui-weight-strong) } .ui-find > [role=listbox] > p { margin: 0; padding: 10px 12px 14px; color: var(--ui-soft) }\n\n/* ---- What a drawing is called ---- */\n.ui-tip { position: fixed; inset: auto; margin: 0; max-width: 260px; padding: 4px 8px; border: 0; border-radius: var(--ui-round-small); background: light-dark(var(--ui-text), color-mix(in srgb, var(--ui-text) 16%, var(--ui-field))); color: light-dark(var(--ui-page), var(--ui-text)); font: var(--ui-size-small)/18px var(--ui-font); pointer-events: none } .ui-tip:popover-open { display: flex; align-items: center; gap: 7px; animation: ui-show var(--ui-time) }\n.ui-tip kbd { padding: 0 5px; border-radius: 4px; background: color-mix(in srgb, currentColor 16%, transparent); font: var(--ui-weight-control) 11px/16px var(--ui-font) }\n\n/* ---- Saying something ---- */\n.ui-notice { --tone: var(--ui-mark); display: flex; align-items: center; gap: var(--ui-space-3); padding: 8px 8px 8px 12px; border-radius: var(--ui-round-card); background: color-mix(in srgb, var(--tone) 11%, var(--ui-field)); color: var(--ui-text); overflow-wrap: anywhere }\n.ui-notice > ui-icon { color: var(--tone); align-self: flex-start; margin-top: calc((max(1em * var(--ui-leading), var(--ui-size-control)) - var(--ui-size-icon)) / 2) } .ui-notice > .ui-grow { padding: calc((var(--ui-size-control) - 1em * var(--ui-leading)) / 2) 0 }\n.ui-notice.ui-is-ok { --tone: var(--ui-ok) } .ui-notice.ui-is-wait { --tone: var(--ui-wait) } .ui-notice.ui-is-bad { --tone: var(--ui-bad) }\n.ui-toasts:popover-open { display: flex; flex-direction: column; align-items: center; gap: var(--ui-space-2) }\n.ui-toasts { position: fixed; inset: auto 0 24px; width: fit-content; height: max-content; max-width: min(520px, calc(100vw - 24px)); margin: 0 auto; padding: 0; border: 0; background: none; overflow: visible; font: var(--ui-size-text)/1.4 var(--ui-font) }\n@keyframes ui-rise { from { opacity: 0; transform: translateY(8px) } }\n.ui-toast { display: flex; align-items: center; gap: var(--ui-space-1); min-height: 40px; padding: 5px 6px 5px 14px; border-radius: var(--ui-round-card); background: var(--ui-field); color: var(--ui-text); box-shadow: var(--ui-shadow); overflow-wrap: anywhere; animation: ui-rise var(--ui-time) var(--ui-ease) } .ui-toast > span { padding-inline-end: var(--ui-space-2) }\n.ui-toast.ui-is-bad { background: color-mix(in srgb, var(--ui-bad) 11%, var(--ui-field)) }\n.ui-toast button { flex: none; min-width: 28px; min-height: 28px; margin: 0; padding: 0 9px; border: 0; border-radius: var(--ui-round-button); background: none; color: var(--ui-soft); font: var(--ui-weight-control) var(--ui-size-text)/1 var(--ui-font); cursor: pointer } .ui-toast button:hover { background: var(--ui-hover); color: var(--ui-text) }\n.ui-empty { display: grid; justify-items: center; gap: var(--ui-space-2); max-width: 44ch; margin: auto; padding: var(--ui-space-5); text-align: center } .ui-empty > * { margin: 0 } .ui-empty > p { color: var(--ui-soft); font-size: var(--ui-size-read); text-wrap: pretty } .ui-empty > .ui-row, .ui-empty > .ui-button { margin-top: var(--ui-space-2) }\n\n/* ---- Small marks ---- */\n.ui-chip { --who: var(--ui-soft); display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-height: 24px; padding: 0 9px; border-radius: var(--ui-round-button); background: color-mix(in srgb, var(--who) 14%, var(--ui-page)); color: var(--ui-text); font-size: var(--ui-size-small); font-weight: var(--ui-weight-control); white-space: nowrap }\n.ui-chip::before { content: \"\"; flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--who) } .ui-chip.ui-agent::before { border-end-start-radius: 1px } .ui-chip.ui-bare::before { content: none } .ui-chip small { color: var(--ui-soft); font-size: inherit; font-weight: 400 }\n.ui-dot { display: inline-block; flex: none; width: 8px; height: 8px; border: 1.5px solid var(--ui-soft); border-radius: 50% }\n.ui-dot.ui-is-ok { background: var(--ui-ok); border-color: var(--ui-ok) } .ui-dot.ui-is-wait { background: var(--ui-wait); border-color: var(--ui-wait) } .ui-dot.ui-is-bad { background: var(--ui-bad); border-color: var(--ui-bad) }\n\n/* ---- Showing things ---- */\n.ui-card { position: relative; display: grid; gap: var(--ui-space-3); align-content: start; padding: var(--ui-space-4); border-radius: var(--ui-round-card); background: var(--ui-page); box-shadow: var(--ui-shadow-sheet) } .ui-card > * { min-width: 0; margin: 0 } .ui-card .ui-cover + small { display: block; font-size: var(--ui-size-small) }\n/* The link or button with this class reaches over the whole card. Others in the card lie on top of it. */\n.ui-card .ui-cover { padding: 0; border: 0; background: none; color: inherit; font: inherit; font-weight: var(--ui-weight-strong); text-align: start; text-decoration: none; cursor: pointer } .ui-card .ui-cover::after { content: \"\"; position: absolute; inset: 0; border-radius: var(--ui-round-card) }\n.ui-card .ui-cover:focus-visible { outline: 0 } .ui-card .ui-cover:focus-visible::after { outline: 2px solid var(--ui-focus); outline-offset: 1px } .ui-card:has(.ui-cover:hover) { background: linear-gradient(var(--ui-hover) 0 0) var(--ui-page) } .ui-card .ui-button { position: relative }\n.ui-facts { display: grid; grid-template-columns: minmax(80px, auto) minmax(0, 1fr); gap: 6px var(--ui-space-4); margin: 0 } .ui-facts dt { color: var(--ui-soft) } .ui-facts dd { margin: 0; overflow-wrap: anywhere }\n.ui-table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums } .ui-table :is(th, td) { padding: 8px 16px 8px 0; border-bottom: 1px solid var(--ui-line); text-align: start; vertical-align: top; overflow-wrap: anywhere } .ui-table tr:last-child > td { border-bottom-color: transparent } .ui-table th { color: var(--ui-faint); font-size: var(--ui-size-small); font-weight: var(--ui-weight-control) } .ui-table .ui-number { padding-inline: 16px 0; text-align: end }\n\n/* ---- A conversation ---- */\n.ui-message { display: grid; gap: 4px; min-width: 0; font-size: var(--ui-size-read); overflow-wrap: anywhere } .ui-message > * { min-width: 0; margin: 0 } .ui-message > header { display: flex; align-items: center; gap: 8px; font-size: var(--ui-size-text); font-weight: var(--ui-weight-control) } .ui-message > header small { color: var(--ui-faint); font-size: var(--ui-size-small); font-weight: 400 }\n.ui-message > p { white-space: pre-wrap } .ui-message > .ui-row { margin-top: 6px } .ui-message .ui-prose { line-height: var(--ui-leading) }\n.ui-message.ui-mine { justify-self: end; max-width: 88%; padding: 7px 12px; border-radius: calc(var(--ui-round-card) + 2px); border-end-end-radius: 4px; background: var(--ui-picked) }\n.ui-working { display: flex; align-items: center; gap: 9px; margin: 0; color: var(--ui-soft) } .ui-working::before { content: \"\"; flex: none; width: 8px; height: 8px; border-radius: 50%; border-end-start-radius: 1px; background: var(--ui-agent); animation: ui-breathe 1.1s ease-in-out infinite alternate }\n@keyframes ui-breathe { to { opacity: .3; transform: scale(.7) } }\nui-composer > textarea { display: block; width: 100%; min-height: 0; max-height: min(40vh, 240px); margin: 0; padding: 10px 12px 4px; border: 0; outline: 0; background: none; color: var(--ui-text); font: var(--ui-size-read)/1.5 var(--ui-font); resize: none; field-sizing: content }\nui-composer > textarea::placeholder { color: var(--ui-faint); opacity: 1 } :is(ui-composer) > textarea:focus-visible { outline: 0 }\n\n/* Nothing jumps: what needs its script keeps out of the way until that has come. */\nui-panel:not(:defined), ui-menu:not(:defined) { display: none }\n\n/* A finger needs more room than a mouse, and a phone zooms in on a field with small text. */\n@media (pointer: coarse) {\n  :root:root, .ui-tokens.ui-tokens, :host(.ui-tokens) { --ui-size-control: var(--ui-size-touch); --ui-size-field: var(--ui-size-touch) } /* twice, so that a look that comes later has no say in it */\n  .ui-input, ui-composer > textarea { font-size: max(16px, var(--ui-size-read)) } .ui-toast button { min-width: var(--ui-size-touch); min-height: var(--ui-size-touch) }\n}\n@media (prefers-reduced-motion: reduce) { .ui-button[aria-busy=true]::before, .ui-working::before, .ui-find > [aria-busy=true]::after { animation: none } }\n/* With colors that the reader has chosen, a fill alone says nothing. */\n@media (forced-colors: active) {\n  .ui-item:is([aria-current]:not([aria-current=false]), [aria-selected=true]), .ui-segmented > :is(label:has(:checked), [aria-pressed=true]), .ui-choices [role=option]:focus, .ui-button[aria-pressed=true], ui-tabs [aria-selected=true] { outline: 2px solid Highlight; outline-offset: -2px }\n  ui-menu, .ui-choices, .ui-tools, .ui-dialog, .ui-toast, .ui-tip, .ui-card { border: 1px solid } .ui-check > input:checked { forced-color-adjust: none }\n  .ui-dot, .ui-chip::before, .ui-working::before { forced-color-adjust: none }\n}\n";

// What every part here is made with.

/** Where there is no page, as on a server that draws React, the file still loads. It only defines nothing. */
const Base = globalThis.HTMLElement ?? class {};
/** Two copies on one page, say from a plugin: the first one stays. */
const define = (name, make) => { if (globalThis.customElements && !customElements.get(name)) customElements.define(name, make); };

const PROPERTIES = new Set(["value", "checked", "selected", "indeterminate", "textContent"]);

/**
 * Makes an element. Text always goes in as text, never as markup.
 *   h("button", { class: "ui-button", "aria-pressed": on, onclick: save }, icon("check"), "Save")
 * Names are as in HTML. null, undefined and false leave something out, among the children too.
 */
function h(tag, props, ...children) {
  const el = document.createElement(tag);
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
  for (const [name, value] of Object.entries(props ?? {})) {
    if (value === null || value === undefined) continue;
    if (name.startsWith("on") && typeof value === "function") el.addEventListener(name.slice(2), value);
    else if (name.startsWith("aria-") || name.startsWith("data-")) el.setAttribute(name, String(value));
    else if (PROPERTIES.has(name)) el[name] = value;
    else if (value === false) continue;
    else if (name === "style" && typeof value === "object") for (const [k, v] of Object.entries(value)) el.style.setProperty(k, v);
    else if (name === "style") el.style.cssText = value;
    else if (typeof value === "object" || typeof value === "function") el[name] = value;
    else el.setAttribute(name, value === true ? "" : value);
  }
  return el;
}

let ids = 0;
/** The element's id, which it gets if it has none. */
const idOf = (el) => (el.id ||= `ui-${(++ids).toString(36)}-${Math.random().toString(36).slice(2, 6)}`);

/** One sheet for all shadow roots of a kind, made when the first is. */
const sheets = new Map();
function styled(root, css) {
  if (!sheets.has(css)) { const sheet = new CSSStyleSheet(); sheet.replaceSync(css); sheets.set(css, sheet); }
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheets.get(css)];
}
/**
 * The library's styles inside a shadow root of yours, where a page's stylesheet doesn't reach.
 * The tokens come in by themselves, so a look and light or dark apply there too.
 */
function useStyles(root) { styled(root, CSS_TEXT); }

/** Reads and writes an attribute as a property. */
const flag = (name) => ({ get() { return this.hasAttribute(name); }, set(on) { this.toggleAttribute(name, !!on); }, configurable: true, enumerable: true });
const words = (name, fallback = "") => ({ get() { return this.getAttribute(name) ?? fallback; }, set(v) { if (v === null || v === undefined) this.removeAttribute(name); else this.setAttribute(name, v); }, configurable: true, enumerable: true });
/** The same for all of an element's attributes. A property that was set before the element was defined goes in too. */
function reflect(make, attributes) { for (const [property, kind] of Object.entries(attributes)) Object.defineProperty(make.prototype, property, kind); }
function catchUp(el, ...properties) {
  for (const p of properties) if (Object.hasOwn(el, p)) { const v = el[p]; delete el[p]; el[p] = v; }
}
const say = (el, name, detail, more) => el.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, ...more }));

/** What has the keyboard, also inside shadow roots. */
function focused() { let at = document.activeElement; while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement; return at; }
const isRtl = (el) => getComputedStyle(el).direction === "rtl";

/** Moves through things that lie in a line: the next one for a key, or undefined when the key means nothing here. */
function step(key, list, now, { across = false, rtl = false } = {}) {
  const at = list.indexOf(now), [back, on] = across ? (rtl ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"]) : ["ArrowUp", "ArrowDown"];
  if (key === "Home") return list[0];
  if (key === "End") return list.at(-1);
  if (key === on) return list[(at + 1) % list.length];
  if (key === back) return list[at < 0 ? list.length - 1 : (at - 1 + list.length) % list.length];
}

const WHO = 8;
/** The same color for a name each time and in every project: a token, "var(--ui-who-3)". */
const colorOf = (name) => `var(--ui-who-${([...String(name)].reduce((sum, c) => (sum * 31 + c.codePointAt(0)) >>> 0, 7) % WHO) + 1})`;

// Icons: lines on a field of 24 by 24, in the color of the text around them.

const ICONS = {
  plus: "M12 5v14M5 12h14", close: "M6 6l12 12M18 6L6 18", check: "M5 12.5l4.5 4.5L19 7", more: "M5 12h.01M12 12h.01M19 12h.01",
  left: "M14.5 6l-6 6 6 6", right: "M9.5 6l6 6-6 6", down: "M6 9.5l6 6 6-6", up: "M6 14.5l6-6 6 6", send: "M12 19V5M5.5 11.5L12 5l6.5 6.5", end: "M12 5v14M5.5 12.5L12 19l6.5-6.5",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4.5 4.5", side: "M5.5 4.5h13a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zM9.5 4.5v15",
  sliders: "M3.5 7.5h8M17 7.5h3.5M3.5 16.5h3.5M12.5 16.5h8M14.25 10.25a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5zM9.75 19.25a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5z",
  chat: "M5.5 4.5h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.5 4v-4h-1a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z", stop: "M7 7h10v10H7z", play: "M8 5.5v13l10.5-6.5z", pause: "M8.5 6v12M15.5 6v12",
  attach: "M19.5 11.5l-7.6 7.6a4.6 4.6 0 0 1-6.5-6.5l7.9-7.9a3.1 3.1 0 0 1 4.4 4.4l-7.9 7.9a1.6 1.6 0 0 1-2.2-2.2l7-7",
  copy: "M10.5 8.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM5.5 15.5a2 2 0 0 1-1-1.7V6.5a2 2 0 0 1 2-2h7.3a2 2 0 0 1 1.7 1",
  out: "M14 4.5h5.5V10M19.5 4.5L11 13M10 5.5H6.5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V14", edit: "M4.5 19.5l1-4.5L16 4.5a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L9 18.5zM14 6.5l3.5 3.5",
  trash: "M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 11.7a1.5 1.5 0 0 0 1.5 1.3h6.4a1.5 1.5 0 0 0 1.5-1.3L17.5 7M10.3 11v5M13.7 11v5",
  folder: "M3.5 7a1.5 1.5 0 0 1 1.5-1.5h4.5l2 2.5H19A1.5 1.5 0 0 1 20.5 9.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z", page: "M6 5a1.5 1.5 0 0 1 1.5-1.5H14L18.5 8v11a1.5 1.5 0 0 1-1.5 1.5H7.5A1.5 1.5 0 0 1 6 19zM14 3.5V8h4.5",
  undo: "M8.5 5L4.5 9l4 4M4.5 9H14a5.5 5.5 0 0 1 0 11H9", history: "M4 12a8 8 0 1 0 2.6-5.9L4 8.5M4 4v4.5h4.5M12 8v4.5l3 1.8", refresh: "M19.5 5v4.5H15M4.5 19v-4.5H9M18.9 9.5A7.5 7.5 0 0 0 5.6 8M5.1 14.5A7.5 7.5 0 0 0 18.4 16",
  info: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 11v5M12 8h.01", warn: "M12 4.5l8.5 15h-17zM12 10v4.5M12 17h.01", person: "M12 11.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5zM4.8 20a7.3 7.3 0 0 1 14.4 0",
  agent: "M12 3.5l2.1 6.4 6.4 2.1-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1z", sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1", moon: "M19.5 14A8 8 0 1 1 10 4.5a6.3 6.3 0 0 0 9.5 9.5z",
  // These two redrawn in lines from Phosphor Icons 2, MIT, Copyright (c) 2023 Phosphor Icons: licenses/phosphor-icons.txt.
  gear: "M10.4 5.3L10.8 3.2L13.2 3.2L13.6 5.3L15.6 6.1L17.4 4.9L19.1 6.6L17.9 8.4L18.7 10.4L20.8 10.8L20.8 13.2L18.7 13.6L17.9 15.6L19.1 17.4L17.4 19.1L15.6 17.9L13.6 18.7L13.2 20.8L10.8 20.8L10.4 18.7L8.4 17.9L6.6 19.1L4.9 17.4L6.1 15.6L5.3 13.6L3.2 13.2L3.2 10.8L5.3 10.4L6.1 8.4L4.9 6.6L6.6 4.9L8.4 6.1zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", shop: "M5.5 4.5h13l2 5v1.2a2.83 2.83 0 0 1-5.67 0 2.83 2.83 0 0 1-5.66 0 2.83 2.83 0 0 1-5.67 0V9.5zM3.5 9.5h17M5 13.3V18a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18v-4.7",
};
const drawn = new Set();

/** Adds icons of your own, or puts yours in place of one here: { rocket: "M12 3…" }. Paths on 24 by 24, drawn as lines. */
function defineIcons(more) {
  Object.assign(ICONS, more);
  for (const ref of drawn) { const el = ref.deref(); if (!el) drawn.delete(ref); else if (el.name in more) el.draw(); }
}
/** The names there are. */
const iconNames = () => Object.keys(ICONS);
/** An icon as an element: icon("plus"). It says nothing by itself, so a button with only an icon needs an aria-label. */
const icon = (name) => h("ui-icon", { name });

const SVG = "http://www.w3.org/2000/svg";
class Icon extends Base {
  static observedAttributes = ["name"];
  #path;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    styled(root, `:host{display:inline-block;flex:none;width:var(--ui-size-icon,16px);height:var(--ui-size-icon,16px)}:host([hidden]){display:none}svg{display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:var(--ui-stroke,1.7);stroke-linecap:round;stroke-linejoin:round}`);
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.append(this.#path = document.createElementNS(SVG, "path"));
    root.append(svg);
    drawn.add(new WeakRef(this));
  }
  connectedCallback() { catchUp(this, "name"); }
  attributeChangedCallback() { this.draw(); }
  draw() {
    const d = Object.hasOwn(ICONS, this.name) ? ICONS[this.name] : "";
    if (!d && this.name) console.warn(`ui-icon: there is no icon "${this.name}". Add it with defineIcons().`);
    this.#path.setAttribute("d", d);
    this.#path.style.fill = this.name === "stop" ? "currentColor" : "";
    // A dot is a line of no length, and wants a wider pen.
    this.#path.style.strokeWidth = this.name === "more" ? "calc(1px * var(--ui-stroke, 1.7) + .9px)" : "";
  }
}
reflect(Icon, { name: words("name") });
define("ui-icon", Icon);

// Asking something, in a dialog of the browser: it keeps the keyboard inside, Escape closes it, and it goes back to where you were.

/**
 * Asks, and resolves when it is answered: false when somebody says no or closes it, else true, or what `run` gave back.
 *   if (await ask({ title: "Delete this draft?", text: "It goes for everybody.", yes: "Delete", danger: true })) …
 * With `run`, the dialog stays until that is done, and shows what it throws. It gets the FormData of the fields in `body`.
 */
function ask({ title, text, body, yes = "OK", no = "Cancel", danger = false, run, className }) {
  return new Promise((resolve) => {
    let result = false, busy = false;
    const heading = h("h2", { class: "ui-title" }, title);
    const wrong = h("p", { class: "ui-bad", role: "alert" });
    const refuse = no && h("button", { type: "button", class: "ui-button", onclick: () => dialog.close() }, no);
    const agree = yes && h("button", { class: `ui-button ui-main${danger ? " ui-danger" : ""}` }, yes);
    const form = h("form", { onsubmit: async (e) => {
      e.preventDefault();
      if (busy) return;
      if (!run) { result = true; return dialog.close(); }
      const data = new FormData(form);
      wrong.textContent = "";
      busy = true;
      agree?.setAttribute("aria-busy", "true");
      try { result = (await run(data)) ?? true; busy = false; dialog.close(); } catch (e) { wrong.textContent = String(e?.message ?? e); } finally { busy = false; agree?.removeAttribute("aria-busy"); }
    } }, heading, text && h("p", {}, text), body, wrong, h("footer", {}, refuse, agree));
    const dialog = h("dialog", { class: `ui-dialog${className ? ` ${className}` : ""}`, oncancel: (e) => { if (busy) e.preventDefault(); }, onclose: () => { dialog.remove(); resolve(result); } }, form);
    dialog.setAttribute("aria-labelledby", idOf(heading));
    document.body.append(dialog);
    dialog.showModal();
    // Where a slip costs something, Enter shouldn't be enough.
    (form.querySelector("[autofocus]") ?? form.querySelector(":is(input, select, textarea):not([type=hidden], :disabled)") ?? (danger ? refuse : agree) ?? refuse)?.focus();
  });
}

// A field, and under it what matches: to go somewhere, or to do something. The page opens it on a button or a key of its choice.

/** The name with what was typed in it set off. */
function marked(name, typed) {
  const at = typed ? name.toLocaleLowerCase().indexOf(typed.toLocaleLowerCase()) : -1;
  return at < 0 ? name : [name.slice(0, at), h("mark", {}, name.slice(at, at + typed.length)), name.slice(at + typed.length)];
}

/**
 * Opens it, and resolves with what was chosen, or null.
 *   await find({ hint: "Search or do something", list: (typed) => [{ name: "Launch plan", icon: "page", note: "Plans", run: open }] })
 * `list` gets what is typed, and gives the rows, now or later. A string among them is a label over the ones after it. `run` is called for the row that is chosen.
 * With `more`, `list` gives only the first rows, and `more(typed, rows)` the ones after those, whenever the end comes near. None means that this was all.
 */
function find({ hint, list, more, icon: drawing = "search", empty = "Nothing matches" }) {
  return new Promise((resolve) => {
    let rows = [], at = 0, turn = 0, chosen = null, typed = "", ended = true, asking = false;
    const hits = h("div", { role: "listbox", "aria-label": hint, onscroll: () => further() });
    const field = h("input", { placeholder: hint, "aria-label": hint, role: "combobox", "aria-expanded": "true", "aria-controls": idOf(hits), "aria-autocomplete": "list", autocomplete: "off", spellcheck: "false", oninput: () => fill() });
    const says = h("p", { class: "ui-unseen", role: "status" });
    const on = (i, look = true) => {
      at = i;
      [...hits.querySelectorAll("[role=option]")].forEach((el, n) => { el.setAttribute("aria-selected", String(n === i)); if (n === i) { field.setAttribute("aria-activedescendant", idOf(el)); if (look) el.scrollIntoView({ block: "nearest" }); } });
    };
    const take = (row) => { chosen = row; dialog.close(); };
    /** Draws rows after the ones that are there. */
    const draw = (all) => all.map((row) => {
      if (typeof row === "string") return h("div", { class: "ui-label", role: "presentation" }, row);
      const i = rows.push(row) - 1;
      return h("div", { class: "ui-item", role: "option", onpointermove: () => { if (at !== i) on(i, false); }, onclick: () => take(row) },
        row.icon && icon(row.icon), h("span", { class: "ui-item-text" }, marked(row.name, typed)), row.note && h("small", {}, row.note), row.keys && h("kbd", { class: "ui-key" }, row.keys));
    });
    async function fill() {
      const now = field.value.trim(), mine = ++turn;
      ended = true; // nothing comes after rows that are on their way out
      const all = await list(now);
      if (mine !== turn) return; // something else was typed while this was looked up
      typed = now;
      rows = [];
      const drawn = draw(all);
      hits.replaceChildren(...(rows.length ? drawn : [h("p", {}, empty)]));
      field.removeAttribute("aria-activedescendant");
      if (rows.length) on(0);
      says.textContent = rows.length ? "" : empty;
      ended = !more || !rows.length;
      wait(false);
      further();
    }
    const wait = (on) => { asking = on; hits.setAttribute("aria-busy", String(on)); };
    /** Near the end of what is there it asks for what comes after, until there is no more. */
    async function further() {
      if (ended || asking || hits.scrollHeight - hits.scrollTop - hits.clientHeight > 160) return;
      const mine = turn;
      wait(true);
      try {
        const all = await more(typed, rows);
        if (mine !== turn || !dialog.isConnected) return;
        ended = !all?.length;
        if (!ended) hits.append(...draw(all));
      } finally { if (mine === turn) wait(false); } // what it throws is the page's, and the next scroll asks again
      further();
    }
    field.addEventListener("keydown", (e) => {
      if (e.isComposing || !rows.length) return;
      const way = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (way) { e.preventDefault(); if (way > 0 && at === rows.length - 1 && !ended) further(); else on((at + way + rows.length) % rows.length); } else if (e.key === "Enter") { e.preventDefault(); take(rows[at]); }
    });
    const dialog = h("dialog", { class: "ui-dialog ui-find", "aria-label": hint, onclick: (e) => { if (e.target === dialog) dialog.close(); }, onclose: () => { dialog.remove(); chosen?.run?.(); resolve(chosen); } }, h("label", {}, icon(drawing), field), hits, says);
    document.body.append(dialog);
    dialog.showModal();
    field.focus();
    fill();
  });
}

// A message that goes away by itself. Nothing in it may be the only place where something is said or can be done.

let region = null, watch = null;
const there = () => region.isConnected && (region.parentNode === document.body || region.parentNode.open);
/** Over everything, and inside an open dialog, since the browser shuts off all that is outside it. */
function place() {
  region ??= h("div", { class: "ui-toasts", popover: "manual", role: "status", "aria-live": "polite" });
  const home = [...document.querySelectorAll("dialog:modal")].at(-1) ?? document.body;
  if (region.parentNode !== home) home.append(region);
  if (region.matches(":popover-open")) region.hidePopover();
  region.showPopover();
  // A dialog takes along what is in it, when it closes or when the page takes it away. What is still to be read moves on.
  watch ??= new MutationObserver(() => {
    if (there()) return;
    const left = [...region.children];
    watch.disconnect();
    if (!left.length) return;
    for (const el of left) el.style.animation = "none"; // it was there already, and only stays
    place();
    for (const el of left) el.dispatchEvent(new Event("pointerleave")); // the browser doesn't say so when it moves, and it would wait for ever
  });
  watch.disconnect();
  if (home !== document.body) watch.observe(document, { childList: true, subtree: true, attributeFilter: ["open"] });
}

/** toast("Moved.", { action: { label: "Undo", run } }). tone: "bad" for what went wrong. Returns a function that takes it away. */
function toast(text, { tone, action, time = action || tone === "bad" ? 10_000 : 5_000 } = {}) {
  let timer = 0;
  const away = () => {
    clearTimeout(timer);
    const back = el.contains(document.activeElement);
    el.remove();
    if (back) region.querySelector("button")?.focus();
    if (!region.childElementCount) { watch.disconnect(); if (region.isConnected) region.hidePopover(); }
  };
  const wait = () => { clearTimeout(timer); if (Number.isFinite(time)) timer = setTimeout(away, time); };
  const hold = () => clearTimeout(timer);
  const el = h("div", { class: `ui-toast${tone ? ` ui-is-${tone}` : ""}`, role: tone === "bad" ? "alert" : null, onpointerenter: hold, onpointerleave: wait, onfocusin: hold, onfocusout: wait },
    h("span", {}, text),
    action && h("button", { type: "button", onclick: () => { away(); action.run(); } }, action.label),
    (action || tone === "bad") && h("button", { type: "button", "aria-label": "Close", onclick: away }, icon("close")));
  place();
  // A screen reader hears what changes in a region that is there already, so the first one waits for it.
  setTimeout(() => {
    if (!there()) place(); // the dialog has closed since
    region.append(el);
    while (region.childElementCount > 3) region.firstElementChild.remove();
  });
  wait();
  return away;
}

// What a button with only a drawing is called, for whoever uses a mouse or the keyboard: data-ui-tip="History", and data-ui-keys="H" if a key does the same.
// It only repeats what aria-label says already, so a screen reader doesn't hear it twice, and a finger misses nothing.

const WAIT = 450;
let bubble = null, soon = 0, last = 0;
const named = (e) => e.composedPath().find((el) => el.matches?.("[data-ui-tip]"));
function hush() {
  clearTimeout(soon);
  if (bubble?.matches(":popover-open")) { bubble.hidePopover(); last = performance.now(); }
}
function tell(el) {
  if (!el.isConnected || !el.dataset.uiTip || (el.getAttribute("aria-expanded") === "true" && !el.hasAttribute("data-ui-fold"))) return;
  bubble ??= h("div", { class: "ui-tip", popover: "manual", "aria-hidden": "true" });
  // Beside an open dialog the browser shuts off everything, and in front of it only what is in it shows.
  const home = el.closest("dialog") ?? document.body;
  if (bubble.parentNode !== home) home.append(bubble);
  bubble.replaceChildren(el.dataset.uiTip, ...(el.dataset.uiKeys ? [h("kbd", {}, el.dataset.uiKeys)] : []));
  if (!bubble.matches(":popover-open")) bubble.showPopover();
  const at = el.getBoundingClientRect(), { width, height } = bubble.getBoundingClientRect();
  bubble.style.left = `${Math.max(8, Math.min(at.left + at.width / 2 - width / 2, innerWidth - width - 8))}px`;
  bubble.style.top = `${at.bottom + height + 14 > innerHeight ? at.top - height - 6 : at.bottom + 6}px`;
}
// One for the page, also when this file is loaded twice.
if (globalThis.document && !document[Symbol.for("ui-tip")]) {
  document[Symbol.for("ui-tip")] = true;
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType === "touch") return;
    const el = named(e);
    if (!el) return hush();
    clearTimeout(soon);
    // The next one along comes at once.
    soon = setTimeout(() => tell(el), bubble?.matches(":popover-open") || performance.now() - last < 300 ? 0 : WAIT);
  });
  document.addEventListener("focusin", (e) => { const el = named(e); if (el?.matches(":focus-visible")) tell(el); else hush(); });
  document.addEventListener("focusout", hush);
  for (const type of ["pointerdown", "scroll"]) document.addEventListener(type, hush, { capture: true, passive: true });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hush(); }, true);
}

// A face for a person, an agent or an app: its picture, or its first letter on a color that stays the same for the name, unless you give it one.

class Avatar extends Base {
  static observedAttributes = ["name", "src", "color"];
  #face;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    styled(root, `:host{display:inline-grid;flex:none;width:var(--ui-avatar,24px);height:var(--ui-avatar,24px);border-radius:50%;overflow:hidden;user-select:none;-webkit-user-select:none}:host([hidden]){display:none}:host([kind=agent]){border-end-start-radius:8%}:host([kind=app]){border-radius:24%}
span{display:grid;place-items:center;font:var(--ui-weight-strong,600) calc(var(--ui-avatar,24px)*.48)/1 var(--ui-font,system-ui);color:var(--who);background:color-mix(in srgb,var(--who) 17%,var(--ui-page,Canvas))}img{width:100%;height:100%;object-fit:cover}`);
    this.#face = root;
  }
  connectedCallback() { catchUp(this, "name", "src", "kind", "color"); this.#draw(); }
  attributeChangedCallback() { if (this.isConnected) this.#draw(); }
  #draw(src = this.src) {
    if (src) return this.#face.replaceChildren(h("img", { src, alt: "", onerror: () => this.#draw("") }));
    const letter = [...this.name.trim()][0]?.toLocaleUpperCase() ?? "?";
    this.#face.replaceChildren(h("span", { "aria-hidden": true, style: { "--who": this.color || colorOf(this.name) } }, letter));
  }
}
reflect(Avatar, { name: words("name"), src: words("src"), color: words("color"), kind: words("kind", "person") });
define("ui-avatar", Avatar);

// A field with its label, its hint and what is wrong with it, tied together for whoever can't see that they are close.

class Field extends Base {
  #wrong; #watch; #said = "";
  connectedCallback() {
    this.#watch ??= new MutationObserver(() => this.#tie());
    this.#watch.observe(this, { childList: true });
    this.addEventListener("invalid", this, true);
    this.addEventListener("input", this);
    this.#tie();
    catchUp(this, "error");
  }
  disconnectedCallback() { this.#watch.disconnect(); this.removeEventListener("invalid", this, true); this.removeEventListener("input", this); }
  /** The input, select or textarea in it. */
  get control() { return this.querySelector("input, select, textarea"); }
  /** What is wrong, shown under the field and read out. Empty: nothing. Typing clears it. */
  get error() { return this.#said; }
  set error(text) {
    this.#said = text ? String(text) : "";
    this.#wrong ??= h("p", { "data-ui-error": "", role: "alert" });
    this.#wrong.textContent = this.#said;
    if (this.#said && !this.#wrong.isConnected) this.append(this.#wrong); else if (!this.#said) this.#wrong.remove();
    this.#tie();
  }
  #tie() {
    const { control } = this, label = this.querySelector(":scope > label"), hint = this.querySelector(":scope > small");
    if (!control) return;
    if (label && !label.contains(control) && label.htmlFor !== control.id) label.htmlFor = idOf(control); else if (label && !label.htmlFor) label.htmlFor = idOf(control);
    const by = [this.#said && this.#wrong, hint].filter(Boolean).map(idOf).join(" ");
    if (by) control.setAttribute("aria-describedby", by); else if (hint || this.#wrong) control.removeAttribute("aria-describedby");
    if (this.#said) control.setAttribute("aria-invalid", "true"); else if (this.#wrong) control.removeAttribute("aria-invalid");
  }
  handleEvent(e) {
    if (e.type === "input") { if (this.#said) this.error = ""; return; }
    // What the browser finds wrong is said here, and not in a bubble that goes away.
    e.preventDefault();
    this.error = e.target.validationMessage;
    if (e.target.form?.querySelector(":is(input, select, textarea):invalid") === e.target) e.target.focus();
  }
}
define("ui-field", Field);

// Tabs. You write the buttons and, if you like, the parts they show, in here or, for tabs in the head of a panel, in that panel. Arrows, Home and End move between them.

class Tabs extends Base {
  static observedAttributes = ["selected"];
  #watch;
  connectedCallback() {
    this.#watch ??= new MutationObserver(() => this.#tie());
    this.#watch.observe(this, { childList: true, subtree: true });
    if (this.#home !== this) this.#watch.observe(this.#home, { childList: true });
    this.addEventListener("click", this);
    this.addEventListener("keydown", this);
    catchUp(this, "selected");
    this.#tie();
  }
  disconnectedCallback() { this.#watch.disconnect(); this.removeEventListener("click", this); this.removeEventListener("keydown", this); }
  attributeChangedCallback() { if (this.isConnected) this.#tie(); }
  /** Where its parts are. */
  get #home() { return this.slot === "tabs" && this.parentElement?.localName === "ui-panel" ? this.parentElement : this; }
  get #buttons() { return [...this.querySelectorAll(":scope > [role=tablist] > button")]; }
  /** Never adds, moves or removes anything of yours, only says what each thing is. */
  #tie() {
    const buttons = this.#buttons, set = (el, name, value) => { if (el.getAttribute(name) !== value) el.setAttribute(name, value); };
    const on = buttons.find((b) => b.value === this.selected) ?? buttons[0];
    for (const b of buttons) {
      set(b, "type", "button"); set(b, "role", "tab"); set(b, "aria-selected", String(b === on)); set(b, "tabindex", b === on ? "0" : "-1");
      const shows = this.#home.querySelector(`:scope > [data-tab="${CSS.escape(b.value)}"]`);
      if (!shows) continue;
      set(b, "aria-controls", idOf(shows)); set(shows, "role", "tabpanel"); set(shows, "aria-labelledby", idOf(b));
      if (shows.hidden !== (b !== on)) shows.hidden = b !== on;
    }
  }
  #choose(button) {
    if (button.value === (this.selected || this.#buttons[0]?.value)) return;
    this.selected = button.value;
    button.scrollIntoView({ block: "nearest", inline: "nearest" });
    say(this, "ui-select", { value: button.value });
  }
  handleEvent(e) {
    const button = e.target.closest?.("button"), buttons = this.#buttons;
    if (!buttons.includes(button)) return;
    if (e.type === "click") return this.#choose(button);
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const next = step(e.key, buttons.filter((b) => !b.disabled), button, { across: true, rtl: isRtl(this) });
    if (!next) return;
    e.preventDefault();
    next.focus();
    this.#choose(next);
  }
}
reflect(Tabs, { selected: words("selected") });
define("ui-tabs", Tabs);

// What opens from a button: which button that is, what the button says about it, and staying beside it. And finding a row by its letters.

/** A button can come after what it opens, get its name later, or be drawn again. One watch for a page or a shadow root tells all that wait in it. */
const watches = new Map();
function watchNames(root, look) {
  let watch = watches.get(root);
  if (!watch) {
    const looks = new Set(), eye = new MutationObserver(() => { for (const l of looks) l(); });
    eye.observe(root, { childList: true, subtree: true, attributeFilter: ["id"] });
    watches.set(root, watch = { looks, eye });
  }
  watch.looks.add(look);
  return () => { watch.looks.delete(look); if (!watch.looks.size) { watch.eye.disconnect(); watches.delete(root); } };
}

/** Puts something that floats under what it belongs to, or over it where there is no room, and never outside the window. */
function putBy(el, at, end = false) {
  const gap = 5, edge = 8;
  el.style.maxHeight = "";
  const { width, height } = el.getBoundingClientRect(), below = innerHeight - at.bottom - gap - edge, above = at.top - gap - edge;
  const under = height <= below || below >= above, most = Math.max(under ? below : above, 80), tall = Math.min(height, most);
  const left = end !== isRtl(el) ? at.right - width : at.left;
  if (height > most) el.style.maxHeight = `${most}px`;
  el.style.top = `${under ? at.bottom + gap : at.top - gap - tall}px`;
  el.style.left = `${Math.max(edge, Math.min(left, document.documentElement.clientWidth - width - edge))}px`;
}
/** Calls `moved` whenever something on the page is somewhere else: after a scroll, in a window of another size, or because something grew or folded. Returns what ends it. */
function follow(of, moved) {
  let frame = 0, was = "";
  const look = () => {
    const el = of();
    if (el?.isConnected) {
      const { x, y, width, height } = el.getBoundingClientRect(), now = `${[x, y, width, height, innerWidth, innerHeight]}`;
      if (was && now !== was) moved();
      was = now;
    }
    frame = requestAnimationFrame(look);
  };
  look();
  return () => cancelAnimationFrame(frame);
}

/** Ties a popover to the button that its `for` names. `kind` is what the button says it opens, and `keys` listens to the button's keys. */
class Tie {
  #el; #kind; #keys; #button = null; #named = false; #unwatch; #end;
  constructor(el, kind, keys) { this.#el = el; this.#kind = kind; this.#keys = keys; }
  connect() { this.#unwatch?.(); this.#unwatch = watchNames(this.#el.getRootNode(), () => this.find()); queueMicrotask(() => this.find()); }
  disconnect() { this.#unwatch?.(); this.#unwatch = null; this.stay(); this.#leave(); }
  /** `for` names another one now. */
  renamed() { this.#named = true; if (this.#el.isConnected) this.find(); }
  get button() { if (!this.#button?.isConnected) this.find(); return this.#button; }
  set button(button) {
    this.#named = false;
    if (button === this.#button) return;
    this.#leave();
    this.#button = button;
    if (!button) return;
    button.popoverTargetElement = this.#el; // the browser opens and closes it, so a click on the button of something open closes it
    button.setAttribute("aria-haspopup", this.#kind);
    this.says(this.#el.matches(":popover-open"));
    if (!this.#el.hasAttribute("aria-label")) this.#el.setAttribute("aria-labelledby", idOf(button));
    if (this.#keys) button.addEventListener("keydown", this.#keys);
  }
  #leave() { if (!this.#button) return; if (this.#keys) this.#button.removeEventListener("keydown", this.#keys); this.#button.popoverTargetElement = null; this.#button = null; }
  find() {
    const name = this.#el.getAttribute("for"), button = this.#el.isConnected && name && this.#el.getRootNode().getElementById?.(name);
    // One that the page gave it stays, as long as it is there.
    if (button && (this.#named || !this.#button?.isConnected)) { this.button = button; this.#named = true; }
  }
  /** The button says whether it is open. */
  says(open) { this.#button?.setAttribute("aria-expanded", String(open)); }
  place() {
    const at = this.button?.getBoundingClientRect();
    if (at) putBy(this.#el, at, this.#el.getAttribute("align") === "end");
    this.#el.setAttribute("data-placed", "");
  }
  /** While it is open it keeps to its button. */
  follow() { this.stay(); this.#end = follow(() => this.#button, () => this.place()); }
  stay() { this.#end?.(); }
}

/** Letters typed one after the other find the next thing that starts with them. */
class Letters {
  #typed = ""; #timer = 0;
  get typing() { return this.#typed !== ""; }
  forget() { this.#typed = ""; }
  /** The one to go to for this key, if it is a letter. A space counts once something was typed. */
  find(e, items, now) {
    if (e.key.length !== 1 || (e.key === " " && !this.#typed)) return;
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => this.forget(), 600);
    this.#typed += e.key.toLocaleLowerCase();
    if (e.key === " ") e.preventDefault();
    const from = this.#typed.length > 1 ? items.indexOf(now) : items.indexOf(now) + 1;
    return [...items.slice(from), ...items.slice(0, from)].find((el) => el.textContent.trim().toLocaleLowerCase().startsWith(this.#typed));
  }
}

// A menu on a button. You write the buttons or links in it. It opens under the button that `for` names, or over it where there is no room.

class Menu extends Base {
  static observedAttributes = ["for"];
  #tie = new Tie(this, "menu", this); #letters = new Letters(); #inside = false; #first = null; #watch;
  connectedCallback() {
    catchUp(this, "for", "align");
    if (!this.hasAttribute("popover")) this.setAttribute("popover", "auto");
    if (!this.hasAttribute("role")) this.setAttribute("role", "menu");
    this.#watch ??= new MutationObserver(() => this.#name());
    this.#watch.observe(this, { childList: true, subtree: true });
    for (const type of ["beforetoggle", "toggle", "click", "keydown"]) this.addEventListener(type, this);
    this.#name();
    this.#tie.connect();
  }
  disconnectedCallback() { this.#watch.disconnect(); this.#tie.disconnect(); for (const type of ["beforetoggle", "toggle", "click", "keydown"]) this.removeEventListener(type, this); }
  attributeChangedCallback() { this.#tie.renamed(); }

  /** The button it belongs to. Set it yourself if it has no id. */
  get button() { return this.#tie.button; }
  set button(el) { this.#tie.button = el; }
  get open() { return this.matches(":popover-open"); }
  show() { if (!this.open) this.showPopover(); }
  close() { if (this.open) this.hidePopover(); }

  get #items() { return [...this.querySelectorAll("button, a[href]")].filter((el) => !el.disabled && el.getAttribute("aria-disabled") !== "true" && !el.hidden); }
  #name() {
    for (const el of this.querySelectorAll("button, a[href]")) {
      const role = !el.hasAttribute("aria-checked") ? "menuitem" : el.closest("[role=group]") && this.contains(el.closest("[role=group]")) ? "menuitemradio" : "menuitemcheckbox";
      if (el.getAttribute("role") !== role) el.setAttribute("role", role);
      if (el.tabIndex !== -1) el.tabIndex = -1;
      if (el.localName === "button" && !el.hasAttribute("type")) el.type = "button";
    }
    if (this.open) this.#tie.place();
  }

  handleEvent(e) {
    if (e.type === "beforetoggle") {
      this.#letters.forget();
      if (e.newState === "closed") this.#inside = this.matches(":focus-within"); else say(this, "ui-open");
    } else if (e.type === "toggle") {
      const open = e.newState === "open";
      this.#tie.says(open);
      if (open) {
        this.#tie.follow();
        this.#tie.place();
        const items = this.#items;
        (this.#first === "last" ? items.at(-1) : items.find((el) => el.getAttribute("aria-checked") === "true") ?? items[0])?.focus({ preventScroll: false });
      } else {
        this.#tie.stay();
        this.removeAttribute("data-placed");
        // Back to the button, unless what was chosen has taken the keyboard somewhere else.
        const now = this.getRootNode().activeElement;
        if (this.#inside && (!now || now === document.body || this.contains(now))) this.button?.focus({ preventScroll: true });
        say(this, "ui-close");
      }
      this.#first = null;
    } else if (e.type === "click") {
      const item = e.target.closest("button, a[href]");
      if (item && this.contains(item) && item.getAttribute("aria-disabled") !== "true") this.close();
    } else this.#key(e);
  }
  #key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.currentTarget !== this) {
      if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || this.open) return;
      e.preventDefault();
      this.#first = e.key === "ArrowUp" ? "last" : null;
      return this.show();
    }
    if (e.key === "Tab") { this.button?.focus(); this.close(); return; } // and the browser goes on from there
    const items = this.#items, now = items.find((el) => el === this.getRootNode().activeElement), next = step(e.key, items, now);
    if (next) { e.preventDefault(); this.#letters.forget(); }
    (next ?? this.#letters.find(e, items, now))?.focus();
  }
}
reflect(Menu, { for: words("for"), align: words("align", "start") });
define("ui-menu", Menu);

// A select whose choices say more than their name. You bring the <select>, and it keeps the value. This draws its list, with the `data-ui-note` of each option under the name.

class Select extends Base {
  #list; #letters = new Letters(); #end; #was = false;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    // The browser's own list would open at a press on the select, so the press goes past it, to this.
    styled(root, ":host{display:inline-block;max-width:100%;cursor:pointer}:host([hidden]){display:none}::slotted(select){pointer-events:none}");
    this.#list = h("div", { class: "ui-choices", role: "listbox", popover: "auto", ontoggle: (e) => { if (e.newState === "closed") { this.#end?.(); this.#list.removeAttribute("data-placed"); } }, onkeydown: (e) => this.#key(e), onclick: (e) => this.#take(e.target.closest("[role=option]"), true) });
    root.append(h("slot"), this.#list);
  }
  connectedCallback() { this.addEventListener("pointerdown", this); this.addEventListener("click", this); this.addEventListener("keydown", this); }
  disconnectedCallback() { this.#end?.(); this.removeEventListener("pointerdown", this); this.removeEventListener("click", this); this.removeEventListener("keydown", this); }
  /** Your select. */
  get control() { return this.querySelector("select"); }
  get open() { return this.#list.matches(":popover-open"); }
  show() { this.#show(false); }
  /** After a press the row is where the mouse is, and the ring is only for the keyboard. */
  #show(pressed) {
    const { control } = this, quiet = { preventScroll: true, ...(pressed && { focusVisible: false }) };
    if (!control || control.matches(":disabled") || this.open) return;
    const row = (option) => option.hidden ? null : h("div", { role: "option", tabindex: "-1", "aria-selected": option.selected, "aria-disabled": option.matches(":disabled") || null, "data-at": option.index, onpointermove: (e) => { if (e.pointerType === "mouse" && !option.matches(":disabled")) e.currentTarget.focus({ preventScroll: true, focusVisible: false }); } },
      h("span", {}, option.label, option.dataset.uiNote && h("small", {}, option.dataset.uiNote)));
    this.#list.replaceChildren(...[...control.children].map((el) => (el.localName === "optgroup" ? h("div", { role: "group", "aria-label": el.label }, [...el.children].map(row)) : el.localName === "option" ? row(el) : null)).filter(Boolean));
    this.#list.setAttribute("aria-label", control.getAttribute("aria-label") ?? [...control.labels].map((l) => l.textContent.trim()).join(" "));
    this.#letters.forget();
    control.focus(quiet); // it goes back there
    this.#list.showPopover();
    const place = () => { const at = control.getBoundingClientRect(); const { style } = this.#list; style.minWidth = `${at.width}px`; style.maxWidth = at.width < 280 ? "" : style.minWidth; putBy(this.#list, at); };
    place();
    this.#list.setAttribute("data-placed", ""); // and it comes from there
    this.#end = follow(() => this.control, place);
    const on = this.#list.querySelector("[aria-selected=true]") ?? this.#rows[0];
    on?.focus(quiet);
    on?.scrollIntoView({ block: "nearest" });
  }
  close() { if (this.open) this.#list.hidePopover(); }
  get #rows() { return [...this.#list.querySelectorAll("[role=option]:not([aria-disabled])")]; }
  /** As when the browser's own list is used: the select has the value, and says so. */
  #take(row, pressed = false) {
    const { control } = this;
    if (!row || row.hasAttribute("aria-disabled")) return;
    this.close();
    control.focus({ preventScroll: true, ...(pressed && { focusVisible: false }) });
    const at = Number(row.dataset.at);
    if (control.selectedIndex === at) return;
    control.selectedIndex = at;
    control.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
    control.dispatchEvent(new Event("change", { bubbles: true }));
  }
  handleEvent(e) {
    if (e.composedPath().includes(this.#list)) return;
    // A press closes an open list before the click comes, and that click shouldn't open it again.
    if (e.type === "pointerdown") this.#was = this.open;
    else if (e.type === "click") { if (!this.#was && !e.defaultPrevented && !e.target.closest("label")) this.#show(e.detail > 0); this.#was = false; }
    else if (!e.defaultPrevented && !e.ctrlKey && !e.metaKey && [" ", "Enter", "ArrowDown", "ArrowUp", "F4"].includes(e.key)) { e.preventDefault(); this.show(); }
  }
  #key(e) {
    e.stopPropagation();
    if (e.ctrlKey || e.metaKey) return;
    const rows = this.#rows, now = this.shadowRoot.activeElement;
    if (e.key === "Tab") return this.#take(now); // and the browser goes on from the select
    if (e.key === "Escape") { e.preventDefault(); this.close(); return this.control.focus({ preventScroll: true }); }
    if (e.key === "Enter" || (e.key === " " && !this.#letters.typing)) { e.preventDefault(); return this.#take(now); }
    const next = step(e.key, rows, now);
    if (next) { e.preventDefault(); this.#letters.forget(); }
    (next ?? this.#letters.find(e, rows, now))?.focus();
  }
}
define("ui-select", Select);

// A part of the page with a title that opens and closes: beside the page in a shell, floating over its corner, or small and on the button that `for` names.

class Panel extends Base {
  static observedAttributes = ["open", "heading", "close-label", "for"];
  #head; #title; #close; #body; #before = null; #tie = new Tie(this, "dialog"); #told = false; #pressed = false;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    styled(root, `*{box-sizing:border-box}:host{display:none;flex-direction:column;width:var(--ui-panel,360px);max-width:100%;height:100%;min-height:0;background:var(--ui-surface);color:var(--ui-text);font:var(--ui-size-text)/var(--ui-leading) var(--ui-font)}@keyframes beside{from{opacity:0;translate:var(--from,-24px 0)}}@keyframes rise{from{opacity:0;translate:0 12px}}
:host([open]){display:flex;animation:beside var(--ui-time-move) var(--ui-ease)}:host([hidden]){display:none}
:host([float]){position:fixed;z-index:20;inset:auto 18px 18px auto;width:min(var(--ui-panel,360px) + 20px,calc(100vw - 24px));height:min(620px,calc(100dvh - 36px));background:var(--ui-page);border-radius:calc(var(--ui-round-card) + 2px);box-shadow:var(--ui-shadow);overflow:hidden}:host([float][open]){animation-name:rise}
:host([float]:dir(rtl)){inset:auto auto 18px 18px}@media(max-width:560px){:host([float]){inset:0;width:100vw;max-width:none;height:100dvh;border-radius:0}}
#head{display:flex;align-items:center;gap:4px;flex:none;min-height:calc(var(--ui-size-control) + 24px);padding:12px 10px 4px 16px}#head:dir(rtl){padding:12px 16px 4px 10px}h2{flex:1;min-width:0;margin:0;font-size:var(--ui-size-title);font-weight:var(--ui-weight-strong);line-height:1.4;letter-spacing:-.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#body{flex:1;min-height:0;overflow:auto;padding:0 16px 16px}:host([flush]) #body{display:flex;flex-direction:column;overflow:hidden;padding:0}:host([flush]) ::slotted(:not([slot])){flex:1;min-height:0}
#foot{flex:none}::slotted([slot=footer]){margin:0 12px 12px}
#head.tabs{padding-block-end:10px;padding-inline-start:10px}#head.tabs h2{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}::slotted([slot=tabs]){flex:1;min-width:0}
:host([popover]){position:fixed;inset:auto;margin:0;padding:0;border:0;width:min(23em,calc(100vw - 16px));max-width:calc(100vw - 16px);height:auto;background:var(--ui-field);border-radius:var(--ui-round-card);box-shadow:var(--ui-shadow);overflow:hidden;animation:none}:host([popover]:not(:popover-open)){display:none}:host([popover]:not([data-placed])){visibility:hidden}:host([popover][data-placed]){animation:ui-come var(--ui-time) var(--ui-ease)}
:host([popover]) #head{min-height:0;padding:8px 8px 4px 16px}:host([popover]) #head:dir(rtl){padding:8px 16px 4px 8px}:host([popover]) #head.tabs{padding-block-end:8px;padding-inline-start:8px}:host([popover]:not([heading])) #head:not(.tabs){display:none}:host([popover]:not([heading])) #head:not(.tabs)+#body{padding-top:14px}`);
    this.#title = h("h2");
    this.#close = h("button", { type: "button", class: "ui-button ui-plain ui-only", onclick: () => this.close() }, icon("close"));
    this.#body = h("div", { id: "body" }, h("slot"));
    this.#head = h("div", { id: "head" }, this.#title, h("slot", { name: "tabs", onslotchange: (e) => this.#head.classList.toggle("tabs", e.target.assignedElements().length > 0) }), h("slot", { name: "actions" }), this.#close);
    root.append(this.#head, this.#body, h("div", { id: "foot" }, h("slot", { name: "footer" })));
    this.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || e.defaultPrevented || e.isComposing) return;
      if (this.popover && e.target.closest?.(":popover-open") !== this) return; // it is for a menu that is open in here
      e.preventDefault();
      this.close();
    });
  }
  connectedCallback() {
    catchUp(this, "heading", "open", "float", "flush", "for", "align");
    if (this.for) this.#small();
    if (!this.hasAttribute("role")) this.setAttribute("role", "region");
    this.attributeChangedCallback("heading");
    if (this.popover) { this.#tie.connect(); this.#pop(); }
  }
  disconnectedCallback() { this.#tie.disconnect(); }
  attributeChangedCallback(name, was, now) {
    if (name === "open") {
      if (!this.isConnected || (was === null) === (now === null)) return;
      if (this.popover && !this.#told) this.#pop();
      say(this, now === null ? "ui-close" : "ui-open");
      return;
    }
    if (name === "for") { if (this.for && this.isConnected) { this.#small(); this.#tie.connect(); } this.#tie.renamed(); return; }
    if (!this.isConnected) return;
    this.#title.textContent = this.heading;
    this.#close.setAttribute("aria-label", this.getAttribute("close-label") ?? "Close");
    if (this.heading || !this.popover) this.setAttribute("aria-label", this.heading);
  }
  /** On a button it is a popover: the browser opens it over everything, and closes it at a press beside it. */
  #small() {
    if (this.popover) return;
    this.popover = "auto";
    if (!this.hasAttribute("role")) this.setAttribute("role", "dialog");
    this.addEventListener("beforetoggle", (e) => {
      if (e.target !== this) return;
      if (e.newState === "open") { this.#before ??= this.button; this.#pressed = !this.open; }
      this.#told = true; this.open = e.newState === "open"; this.#told = false;
    });
    this.addEventListener("toggle", (e) => {
      if (e.target !== this) return;
      const open = e.newState === "open";
      this.#tie.says(open);
      if (!open) { this.#tie.stay(); this.removeAttribute("data-placed"); this.#before = null; return; }
      this.#tie.follow();
      this.#tie.place();
      if (this.#pressed) this.#enter();
    });
    // Whoever goes on with the keyboard doesn't want it to lie over what comes next.
    this.addEventListener("focusout", (e) => { if (this.open && e.relatedTarget && !this.contains(e.relatedTarget) && e.relatedTarget !== this.button) this.close(); });
  }
  /** The popover follows `open`. */
  #pop() { if (this.open === this.matches(":popover-open")) return; if (this.open) { this.showPopover(); this.#tie.place(); } else this.hidePopover(); }
  /** The button it opens from. Set it yourself if that has no id. */
  get button() { return this.#tie.button; }
  set button(el) { if (el) this.#small(); this.#tie.button = el; }
  #enter() {
    const first = (what) => [...this.querySelectorAll(what)].find((el) => el.checkVisibility());
    const on = first("[autofocus]") ?? first("textarea, input:not([type=hidden]), select") ?? first(":scope > [slot=tabs] [aria-selected=true]") ?? (this.#close.checkVisibility() ? this.#close : first("button, a[href], [tabindex]"));
    if (!on) this.tabIndex = -1;
    (on ?? this).focus();
  }
  /** Opens it and puts the keyboard in it: on what has autofocus, or else on its first field, or on Close. */
  show() {
    if (!this.open) { this.#before = focused(); this.open = true; }
    this.#enter();
  }
  /** Closes it. The keyboard goes back to where it was before, if it was in here. */
  close() {
    if (!this.open) return;
    const inside = this.matches(":focus-within"), before = this.#before;
    this.open = false;
    this.#before = null;
    if (inside && before?.isConnected) before.focus();
  }
  toggle() { if (this.open) this.close(); else this.show(); }
}
reflect(Panel, { for: words("for"), align: words("align", "start"), heading: words("heading"), open: flag("open"), float: flag("float"), flush: flag("flush") });
define("ui-panel", Panel);

// The frame of an app: a side that folds away, the main part as a sheet on the ground, and room for a panel. On a narrow screen the side and the panel lie over the main part.
// With fold="peek" the folded side comes out over the main part while somebody is at the edge, and goes again after them.

const COME = 120, GO = 300; // so that a mouse on its way to somewhere else doesn't bring it out, and a small slip doesn't lose it
class Shell extends Base {
  static observedAttributes = ["folded", "fold"];
  #side; #main; #panel; #edge; #narrow = false; #drawer = false; #out = false; #size; #opener = null; #slots; #soon = 0; #over = false; #by = ""; #from = null;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    styled(root, `*{box-sizing:border-box}:host{display:block;height:100%;min-height:0;color:var(--ui-text)}:host([hidden]){display:none}
#all{position:relative;display:grid;grid-template:minmax(0,1fr)/auto minmax(0,1fr) auto;height:100%;overflow:hidden;background:var(--ui-surface)}
#side{--w:var(--ui-side,248px);grid-area:1/1;width:var(--w);min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--ui-line) transparent}#main,#panel{min-width:0;min-height:0}#panel{grid-area:1/3;pointer-events:none}::slotted([slot=panel]){pointer-events:auto}::slotted(*){box-sizing:border-box}::slotted([slot=side]){min-height:100%}
#main{grid-area:1/2;z-index:1;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);margin:var(--ui-space-2);margin-inline-start:0;overflow:hidden;border-radius:var(--ui-round-card);background:var(--ui-page);box-shadow:var(--ui-shadow-sheet)}
#shade{display:none;position:absolute;inset:0;z-index:3;background:var(--ui-shade)}@keyframes in{from{opacity:0}}@keyframes side{from{translate:calc(-100%*var(--way,1)) 0}}
:host([data-side=none]) #side{visibility:hidden}:host(:is([data-side=none],[data-side=peek])) #side{margin-inline-start:calc(-1*var(--w))}:host(:is([data-side=none],[data-side=peek])) #main{margin-inline-start:var(--ui-space-2)}#all.bare #side{display:none}:host([data-side=strip]) #side{--w:56px;scrollbar-width:none}
.moves #side{transition:margin var(--ui-time-move) var(--ui-ease),width var(--ui-time-move) var(--ui-ease)}.moves #main{transition:margin var(--ui-time-move) var(--ui-ease)}
:host([flush]) #main{margin:0;border-radius:0}
#edge{display:none;position:absolute;z-index:3;inset-block:0;inset-inline-start:0;width:10px;margin:0;padding:0;border:0;background:none;cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent}#edge::before{content:"";position:absolute;inset:calc(50% - 18px) auto auto 2px;width:4px;height:36px;border-radius:4px;background:var(--ui-mark);transition:opacity var(--ui-time),background-color var(--ui-time)}#edge:dir(rtl)::before{inset-inline:auto 2px}#edge:hover::before{background:var(--ui-soft)}#edge:focus-visible{outline:0}#edge:focus-visible::before{outline:2px solid var(--ui-focus);outline-offset:1px}
.peek #side{z-index:0}.peeks #edge{display:block}.peeks.out #edge::before{opacity:0}.peeks #side{z-index:4;margin-block:var(--ui-space-2);border-radius:var(--ui-round-card);background:var(--ui-surface);overscroll-behavior:contain}.peeks.out #side{visibility:visible;translate:calc((100% + var(--ui-space-2))*var(--way,1)) 0;box-shadow:var(--ui-shadow)}
.out.touch #shade{display:block;background:none}.peek.moves #side{transition:margin var(--ui-time-move) var(--ui-ease),translate var(--ui-time-move) var(--ui-ease),z-index var(--ui-time-move) var(--ui-ease)}.peeks.moves:not(.out) #side{transition:margin var(--ui-time-move) var(--ui-ease),translate var(--ui-time-move) var(--ui-ease),visibility var(--ui-time-move)}
@media(pointer:coarse){#edge{inset-block:calc(50% - 60px) auto;width:24px;height:120px}}@media(forced-colors:active){#edge::before{background:ButtonText}.peeks.out #side{border:1px solid}}
.over #panel{grid-area:auto;position:absolute;z-index:2;inset-block:0;inset-inline-end:0;max-width:100%}.over ::slotted([slot=panel]){box-shadow:var(--ui-shadow)}
.narrow #main{margin:0!important;border-radius:0;box-shadow:none}.narrow #side{grid-area:auto;position:absolute;z-index:4;inset-block:0;inset-inline-start:0;width:var(--ui-side-over,min(var(--ui-side,248px) + 40px,86%));max-width:100%;margin:0!important;transition:none;background:var(--ui-surface);box-shadow:var(--ui-shadow)}:host(:dir(rtl)){--way:-1}.narrow.drawer #side{animation:side var(--ui-time-move) var(--ui-ease)}.narrow.drawer #shade{display:block;animation:in var(--ui-time)}.narrow #panel{inset-inline:0}.narrow ::slotted([slot=panel]){--ui-panel:100%;--from:0 24px}`);
    this.#slots = { side: h("slot", { name: "side" }), panel: h("slot", { name: "panel" }) };
    this.#side = h("div", { id: "side", part: "side" }, this.#slots.side);
    this.#main = h("div", { id: "main" }, h("slot"));
    this.#panel = h("div", { id: "panel" }, this.#slots.panel);
    this.#edge = h("button", { id: "edge", type: "button", part: "edge", "aria-controls": "side", onclick: (e) => { this.#peek(); if (!e.detail) this.#enter(); } });
    root.append(h("div", { id: "all" }, this.#edge, this.#side, this.#main, this.#panel, h("div", { id: "shade", onclick: () => { if (this.#drawer) this.#shut(); else this.#tuck(); } })));
    this.addEventListener("click", (e) => {
      const way = e.composedPath(), button = way.find((el) => el.matches?.("[data-ui-fold]"));
      if (way.find((el) => el.localName === "ui-shell") !== this) return; // one in this one, which has seen to it
      if (button) { if (!this.#drawer) this.#opener = button; this.toggle(); return; }
      if (!this.#drawer && !this.#out) return;
      // Whoever chose something is done with it. A mouse that is still there isn't.
      if (!way.some((el) => el.matches?.("a[href], button.ui-item"))) return;
      if (this.#drawer) this.#shut(); else if (this.#by !== "mouse" && way.includes(this.#side)) this.#tuck();
    });
    this.addEventListener("keydown", (e) => { if (e.key === "Escape" && (this.#drawer || this.#out) && !e.defaultPrevented) { e.preventDefault(); if (this.#drawer) this.#shut(); else this.#tuck(); } });
    this.addEventListener("keydown", () => { this.#by = "keys"; }, true);
    this.addEventListener("pointerdown", (e) => { this.#by = e.pointerType; if (this.#out && !this.#at(e)) this.#tuck(); }, true); // the shade does it for a finger, which could be on a frame
    for (const part of [this.#edge, this.#side]) {
      part.addEventListener("pointerenter", (e) => { if (e.pointerType === "touch" || e.buttons) return; this.#over = true; clearTimeout(this.#soon); if (part === this.#edge && !this.#out) this.#soon = setTimeout(() => this.#peek(), COME); });
      part.addEventListener("pointerleave", (e) => { if (e.pointerType === "touch") return; this.#over = false; this.#later(); });
    }
    this.#side.addEventListener("focusout", () => { if (this.#out) this.#later(0); });
    // A finger presses the edge, or draws the side in from there.
    this.#edge.addEventListener("pointerdown", (e) => { this.#from = e.pointerType === "touch" ? e.clientX : null; });
    this.#edge.addEventListener("pointermove", (e) => { if (this.#from !== null && (e.clientX - this.#from) * (isRtl(this) ? -1 : 1) > 16) { this.#from = null; this.#peek(); } });
    this.#slots.side.addEventListener("slotchange", () => this.#draw());
    // What scrolls in the main part is yours. Once it has moved, a bar over it gets its line. What scrolls in a frame isn't heard here: then the page sets scrolled.
    this.#main.addEventListener("scroll", (e) => this.toggleAttribute("data-scrolled", e.target.scrollTop > 2), { capture: true, passive: true });
  }
  connectedCallback() {
    catchUp(this, "folded", "fold", "flush", "remember", "scrolled");
    if (this.remember) try { const was = localStorage.getItem(`ui-shell:${this.remember}`); if (was !== null) this.folded = was === "1"; } catch { /* then it starts as written */ }
    this.#size ??= new ResizeObserver(([{ contentRect: { width } }]) => this.#fit(width));
    this.#size.observe(this);
    this.#fit(this.clientWidth);
    // It starts where it is, and moves from then on.
    requestAnimationFrame(() => requestAnimationFrame(() => this.#side.parentNode.classList.add("moves")));
  }
  disconnectedCallback() { this.#size.disconnect(); clearTimeout(this.#soon); this.#over = this.#out = false; }
  attributeChangedCallback() { if (this.isConnected) this.#draw(); }
  /** Whether there is only room for one part at a time. */
  get narrow() { return this.#narrow; }
  /** Folds the side away or brings it back. On a narrow screen it comes over the main part. */
  toggle() {
    if (this.#narrow) { if (this.#drawer) this.#shut(); else this.#pull(); return; }
    this.folded = !this.folded;
    if (this.remember) try { localStorage.setItem(`ui-shell:${this.remember}`, this.folded ? "1" : "0"); } catch { /* then it is as written next time */ }
    say(this, "ui-fold", { folded: this.folded });
  }
  #fit(width) {
    if (!width) return;
    const narrow = width < 720, all = this.#side.parentNode;
    all.classList.toggle("narrow", narrow);
    all.classList.toggle("over", width < 1040);
    if (narrow !== this.#narrow) { this.#narrow = narrow; if (!narrow) this.#open(false); this.#out = false; }
    this.#draw();
  }
  #open(on) { this.#drawer = on; this.#side.parentNode.classList.toggle("drawer", on); this.#main.inert = this.#panel.inert = on; this.#draw(); }
  #pull() { this.#open(true); this.#enter(); }
  #shut() { if (!this.#drawer) return; const back = this.querySelector("[slot=side]")?.matches(":focus-within"); this.#open(false); if (back) (this.#opener?.isConnected && this.#opener.checkVisibility() ? this.#opener : this.querySelector("[data-ui-fold]"))?.focus(); }
  /** The folded side comes out over the main part, and goes back in. */
  #peek() { clearTimeout(this.#soon); if (this.#out || !this.#side.parentNode.classList.contains("peeks")) return; this.#out = true; this.#draw(); }
  #tuck() {
    clearTimeout(this.#soon);
    if (!this.#out) return;
    const back = this.#holds();
    this.#out = false;
    if (back) this.#edge.focus({ preventScroll: true });
    this.#draw();
  }
  #enter() { (this.querySelector("[slot=side] [aria-current]:not([aria-current=false])") ?? this.querySelector("[slot=side] :is(a, button, input)"))?.focus(); }
  #at(e) { const way = e.composedPath(); return [this.#side, this.#edge, this.#side.parentNode.lastChild].some((el) => way.includes(el)); }
  /** Whether the keyboard is in the side. */
  #holds() { const side = this.querySelector("[slot=side]"); return !!side?.contains(this.getRootNode().activeElement); }
  /** Goes in, once nobody is there: no mouse, no keyboard, and no menu that was opened from it. */
  #later(wait = GO) {
    clearTimeout(this.#soon);
    this.#soon = setTimeout(() => {
      if (!this.#out || this.#over || (this.#by === "touch" && wait)) return;
      if (this.querySelector("[slot=side] :popover-open") || document.querySelector("dialog:modal")) this.#later(); else if (!this.#holds() || !focused().matches(":focus-visible")) this.#tuck();
    }, wait);
  }
  #draw() {
    const there = this.#slots.side.assignedElements().length > 0;
    const peeks = there && !this.#narrow && this.folded && this.fold === "peek", all = this.#side.parentNode;
    if (!peeks) this.#out = false;
    const shows = !there ? "none" : this.#narrow ? (this.#drawer ? "open" : "none") : !this.folded ? "open" : this.fold === "strip" ? "strip" : this.#out ? "peek" : "none";
    const lost = shows === "none" && this.querySelector("[slot=side]")?.matches(":focus-within");
    for (const [name, on] of Object.entries({ bare: !there, peek: this.fold === "peek" && !this.#narrow, peeks, out: this.#out, touch: this.#by === "touch" })) all.classList.toggle(name, on);
    this.#edge.setAttribute("aria-expanded", String(this.#out));
    this.#edge.setAttribute("aria-label", this.querySelector("[slot=side]")?.getAttribute("aria-label") ?? "Side");
    if (this.getAttribute("data-side") !== shows) this.setAttribute("data-side", shows);
    const folds = [...this.querySelectorAll("[data-ui-fold]")].filter((b) => b.closest("ui-shell") === this);
    for (const b of folds) b.setAttribute("aria-expanded", String(shows === "open"));
    if (lost) folds.find((b) => !b.closest("[slot=side]"))?.focus();
  }
}
reflect(Shell, { folded: flag("folded"), fold: words("fold", "away"), flush: flag("flush"), remember: words("remember"), scrolled: flag("data-scrolled") });
define("ui-shell", Shell);

// A place where things are added at the end: a conversation, or what a program prints. It follows the end until somebody scrolls up to read.

class Log extends Base {
  static observedAttributes = ["label", "end-label"];
  #box; #jump; #sizes; #follows = true; #was = 0;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    styled(root, `*{box-sizing:border-box}:host{position:relative;display:flex;flex-direction:column;min-height:0}:host([hidden]){display:none}
#box{flex:1;min-height:0;overflow:auto;overflow-anchor:none;overscroll-behavior:contain;border-radius:inherit}#box:focus-visible{outline-offset:-2px}#in{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--ui-gap,var(--ui-space-4));padding:var(--ui-space-3) var(--ui-space-4)}
#jump{position:absolute;bottom:10px;left:50%;translate:-50% 0;border-radius:50%;border-color:transparent;background:var(--ui-field);box-shadow:var(--ui-shadow)}`);
    this.#box = h("div", { id: "box", tabindex: "0", role: "log", onscroll: () => this.#look() }, h("div", { id: "in" }, h("slot")));
    this.#jump = h("button", { id: "jump", type: "button", class: "ui-button ui-only", hidden: true, onclick: () => { this.toEnd(); this.#box.focus({ preventScroll: true }); } }, icon("end"));
    root.append(this.#box, this.#jump);
  }
  connectedCallback() {
    catchUp(this, "label");
    this.#sizes ??= new ResizeObserver(() => { if (this.#follows) this.toEnd(); else this.#look(); });
    this.#sizes.observe(this.#box);
    this.#sizes.observe(this.#box.firstChild);
    this.attributeChangedCallback();
  }
  disconnectedCallback() { this.#sizes.disconnect(); }
  attributeChangedCallback() { this.#box.setAttribute("aria-label", this.label); this.#jump.setAttribute("aria-label", this.getAttribute("end-label") ?? "Go to the end"); }
  /** Whether it goes along with what is added. */
  get follows() { return this.#follows; }
  toEnd() { this.#box.scrollTop = this.#box.scrollHeight; this.#was = this.#box.scrollTop; this.#set(true); }
  #look() {
    const { scrollHeight, scrollTop, clientHeight } = this.#box, up = scrollTop < this.#was - 1;
    this.#was = scrollTop;
    // The news of a scroll can come after more was added, so being away from the end isn't enough: somebody has to have gone up.
    if (scrollHeight - scrollTop - clientHeight < 32) this.#set(true); else if (up) this.#set(false);
  }
  #set(on) { if (on === this.#follows) return; this.#follows = on; this.#jump.hidden = on; say(this, "ui-follow", { follows: on }); }
}
reflect(Log, { label: words("label", "Log") });
define("ui-log", Log);

// Where somebody writes a message. You bring the <textarea>. Enter sends, Shift and Enter makes a new line, and it grows with what is in it.

class Composer extends Base {
  static observedAttributes = ["busy", "disabled", "send-label", "stop-label"];
  #frame; #send; #stop;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    styled(root, `*{box-sizing:border-box}:host{display:block;min-width:0}:host([hidden]){display:none}#frame{border:1px solid var(--ui-edge);border-radius:var(--ui-round-card);background:var(--ui-field);transition:border-color var(--ui-time)}#frame.on{outline:2px solid var(--ui-focus);outline-offset:-1px}
::slotted([slot=about]){margin:8px 8px 0}#row{display:flex;align-items:center;gap:4px;padding:5px}#row i{flex:1}#row .ui-main{--ui-size-icon:14px}#row .ui-main[aria-disabled=true]{opacity:1;background:var(--ui-picked);border-color:transparent;color:var(--ui-soft)}:host([disabled]) #frame{opacity:.55}`);
    this.#send = h("button", { type: "button", class: "ui-button ui-main ui-only", onclick: () => this.send() }, icon("send"));
    this.#stop = h("button", { type: "button", class: "ui-button ui-main ui-only", hidden: true, onclick: () => { say(this, "ui-stop"); this.input?.focus(); } }, icon("stop"));
    this.#frame = h("div", { id: "frame" }, h("slot", { name: "about" }), h("slot", { onslotchange: () => this.#look() }), h("div", { id: "row" }, h("slot", { name: "tools" }), h("i"), this.#send, this.#stop));
    root.append(this.#frame);
    this.addEventListener("input", () => this.#look());
    this.addEventListener("focusin", (e) => this.#frame.classList.toggle("on", e.target === this.input));
    this.addEventListener("focusout", () => this.#frame.classList.remove("on"));
    this.addEventListener("keydown", (e) => {
      // While letters are being put together, as in Japanese, Enter takes the word. Safari says so only with 229.
      if (e.key !== "Enter" || e.target !== this.input || e.defaultPrevented || e.shiftKey || e.isComposing || e.keyCode === 229) return;
      // A phone's keyboard has no Shift and Enter, so there Enter is a new line and the button sends.
      if (globalThis.matchMedia?.("(pointer: coarse)").matches && !e.metaKey && !e.ctrlKey) return;
      e.preventDefault();
      this.send();
    });
    // A press beside the text, but in the frame, is meant for the text.
    this.#frame.addEventListener("pointerdown", (e) => { if (e.target === this.#frame || e.target.id === "row" || e.target.localName === "i") { e.preventDefault(); this.input?.focus(); } });
  }
  connectedCallback() { catchUp(this, "busy", "disabled", "value"); this.attributeChangedCallback(); }
  attributeChangedCallback() {
    this.#send.setAttribute("aria-label", this.getAttribute("send-label") ?? "Send");
    this.#stop.setAttribute("aria-label", this.getAttribute("stop-label") ?? "Stop");
    const had = this.shadowRoot.activeElement;
    this.#send.hidden = this.busy; this.#stop.hidden = !this.busy;
    if (had?.hidden) this.input?.focus();
    this.#look();
  }
  /** Your textarea. */
  get input() { return this.querySelector("textarea"); }
  get value() { return this.input?.value ?? ""; }
  set value(text) { if (this.input) { this.input.value = text; this.#look(); } }
  /** Sends what is there, as Enter does. The text goes away, unless ui-send is told preventDefault(). Nothing goes while busy. */
  send() {
    const text = this.value.trim();
    if (!text || this.busy || this.disabled) return;
    if (say(this, "ui-send", { text }, { cancelable: true })) this.value = "";
    this.input.focus();
  }
  #look() {
    const { input } = this;
    if (!input) return;
    if (input.disabled !== this.disabled) input.disabled = this.disabled;
    if (!input.hasAttribute("rows")) input.rows = 1;
    // Not disabled, since then the keyboard would fall out of it when the text goes.
    this.#send.setAttribute("aria-disabled", String(!input.value.trim() || this.disabled));
    if (!globalThis.CSS?.supports("field-sizing", "content")) { input.style.height = "auto"; input.style.height = `${input.scrollHeight}px`; }
  }
}
reflect(Composer, { busy: flag("busy"), disabled: flag("disabled") });
define("ui-composer", Composer);

export { ask, colorOf, defineIcons, find, h, icon, iconNames, toast, useStyles };
