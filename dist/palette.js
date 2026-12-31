/*! Palette 0.1.0. MIT licence. Copyright (c) 2026 phantamorphism */
/** The stylesheet, for useStyles(). */
const CSS_TEXT = "/* The tokens. Every other file uses these and holds no color, size or font of its own.\n   To give a project its own look, set the ones that differ after this file: see looks/. */\n:root {\n  color-scheme: light dark;\n\n  /* Color: what things stand on */\n  --ui-page: light-dark(#ffffff, #15171a); /* The page itself */\n  --ui-surface: light-dark(#f4f5f7, #0f1113); /* Beside or under the page: a side, a quoted part, a message of yours */\n  --ui-field: light-dark(#ffffff, #1c1f23); /* Inside a field, a menu or a dialog */\n\n  /* Color: text and lines */\n  --ui-text: light-dark(#191c21, #e9ebee); /* Text */\n  --ui-soft: light-dark(#5b6270, #a0a7b3); /* Text that matters less, and quiet icons */\n  --ui-line: light-dark(#dfe2e7, #2d3238); /* A line between things, and the edge of a button */\n  --ui-edge: light-dark(#858c98, #6f7682); /* The edge of a field. At least 3:1 on what is around it */\n\n  /* Color: meaning */\n  --ui-accent: light-dark(#2348b8, #9ab4ff); /* The one strong button, and what is chosen */\n  --ui-on-accent: light-dark(#ffffff, #0e1a3c); /* Text on the accent */\n  --ui-focus: light-dark(#1f6fe0, #7fb0ff); /* The ring on what has the keyboard */\n  --ui-ok: light-dark(#1a7440, #62d08f); /* It works, it runs, it is done */\n  --ui-wait: light-dark(#875600, #efbd66); /* It takes a while, or needs a look */\n  --ui-bad: light-dark(#b0271d, #ff9c92); /* It failed, or it takes something away */\n  --ui-shade: light-dark(rgb(16 18 22 / .38), rgb(0 0 0 / .6)); /* Over the page, behind a dialog */\n\n  /* Color: telling people, agents and kinds apart. colorOf(name) picks one */\n  --ui-who-1: light-dark(#ad2155, #ff8fb3);\n  --ui-who-2: light-dark(#1860a5, #74b8f5);\n  --ui-who-3: light-dark(#a43b0a, #ffa06b);\n  --ui-who-4: light-dark(#5f3dc4, #b9a2fd);\n  --ui-who-5: light-dark(#0b6575, #5fd0e0);\n  --ui-who-6: light-dark(#7c4b05, #e6b455);\n  --ui-who-7: light-dark(#872d8c, #e59bea);\n  --ui-who-8: light-dark(#216630, #7fd48f);\n\n  /* Letters */\n  --ui-font: system-ui, -apple-system, \"Segoe UI\", sans-serif; /* Everything that isn't code */\n  --ui-font-head: var(--ui-font); /* Titles */\n  --ui-mono: ui-monospace, \"SF Mono\", Menlo, \"DejaVu Sans Mono\", monospace; /* Code, paths and logs */\n  --ui-size-small: 12.5px; /* Hints, times and counts */\n  --ui-size-text: 14px; /* Text and controls */\n  --ui-size-title: 16px; /* The title of a panel, a dialog or a section */\n  --ui-size-head: 22px; /* The title of a page */\n  --ui-leading: 1.45; /* Height of a line of text */\n  --ui-weight-control: 550; /* Text on a button */\n  --ui-weight-strong: 620; /* Names and titles */\n  --ui-weight-head: var(--ui-weight-strong); /* The title of a page */\n  --ui-track-head: -.015em; /* Room between the letters of the title of a page */\n\n  /* Sizes */\n  --ui-size-control: 34px; /* Height of a button or a field with a mouse */\n  --ui-size-touch: 44px; /* The same with a finger */\n  --ui-size-icon: 18px; /* An icon */\n  --ui-space-1: 4px; /* Inside one thing */\n  --ui-space-2: 8px; /* Between things that belong together */\n  --ui-space-3: 12px;\n  --ui-space-4: 16px; /* Around the content of a panel or a card */\n  --ui-space-5: 24px; /* Between sections */\n  --ui-space-6: 32px;\n  --ui-side: 264px; /* Width of the side of a shell */\n  --ui-panel: 360px; /* Width of a panel */\n\n  /* Shape and movement */\n  --ui-line-width: 1px; /* A line, and the edge of a button or a field */\n  --ui-frame: var(--ui-line-width) solid; /* The edge of a card, a menu or a dialog: how wide, and which kind */\n  --ui-icon-line: 1.7; /* The pen that icons are drawn with, on 24 by 24 */\n  --ui-round-small: 5px; /* Corners of a mark or a row in a menu */\n  --ui-round: 7px; /* Corners of a button, a field or a row */\n  --ui-round-card: 11px; /* Corners of a card, a menu, a dialog or a message */\n  --ui-round-person: 50%; /* The face of a person */\n  --ui-round-agent: 24%; /* The face of an agent or an app */\n  --ui-face: 17%; /* How much of its color is behind the letter of a face. With 100%, */\n  --ui-face-letter: 100%; /* how much is in the letter: 0% there, which leaves the color of the page */\n  --ui-chip: 14%; /* How much of its color is in a chip */\n  --ui-shadow: 0 1px 2px rgb(0 0 0 / .08), 0 10px 32px rgb(0 0 0 / .18); /* Under what floats over the page */\n  --ui-time: .14s; /* How long a change of color or place takes. 0s for people who ask for less movement */\n}\n@media (prefers-reduced-motion: reduce) { :root { --ui-time: 0s } }\n\n/* Light or dark, whatever the system says. On <html>, or on any part of a page. */\n[data-theme=light] { color-scheme: light }\n[data-theme=dark] { color-scheme: dark }\n\n/* Worked out from the ones above, again wherever the theme changes. */\n:root, [data-theme] {\n  --ui-button: var(--ui-field); /* Inside a button */\n  --ui-button-edge: var(--ui-line); /* The edge of a button */\n  --ui-hover: color-mix(in srgb, var(--ui-text) 6%, transparent); /* Over what is there, under the mouse */\n  --ui-picked: color-mix(in srgb, var(--ui-text) 10%, transparent); /* Over what is there, when it is the one */\n  --ui-on-picked: var(--ui-text); /* Text on that */\n  --ui-soft-picked: var(--ui-soft); /* Text that matters less on that */\n  --ui-mine: color-mix(in srgb, var(--ui-text) 6%, var(--ui-surface)); /* A message of yours */\n  --ui-on-mine: var(--ui-text); /* Text on that */\n  --ui-card: var(--ui-field); /* A card */\n  --ui-code: var(--ui-surface); /* Code */\n  --ui-side-scheme: initial; /* dark, for a side that is dark in the light theme too. Every token then has its dark value in there */\n  --ui-side-ground: var(--ui-surface); /* The side of a shell, or what has ui-side. The ones below hold in there */\n  --ui-side-field: var(--ui-field); /* Inside a field or a button there */\n  --ui-side-text: var(--ui-text); /* Text there */\n  --ui-side-soft: var(--ui-soft); /* Text that matters less there */\n  --ui-side-line: var(--ui-line); /* A line there, and between the side and the page */\n  --ui-side-edge: var(--ui-edge); /* The edge of a field there */\n  --ui-side-accent: var(--ui-accent); /* The one strong button there */\n  --ui-side-on-accent: var(--ui-on-accent); /* Text on that */\n  --ui-side-focus: var(--ui-focus); /* The ring there */\n  --ui-side-hover: var(--ui-hover); /* Under the mouse there */\n  --ui-side-picked: var(--ui-picked); /* The one that is open there */\n  --ui-side-on-picked: var(--ui-on-picked); /* Text on that */\n  --ui-side-soft-picked: var(--ui-soft-picked); /* Text that matters less on that */\n}\n\n/* The looks of everything. One class each, so a page's own class can change any of it, and nothing here touches\n   an element that has none of these classes. */\n\n/* Put on <body>, or around any part of a page. */\n.ui { background: var(--ui-page); color: var(--ui-text); font: var(--ui-size-text)/var(--ui-leading) var(--ui-font); -webkit-text-size-adjust: 100% }\nbody.ui { margin: 0 }\n:where(.ui, .ui *, [class*=\"ui-\"], [class*=\"ui-\"] *) { box-sizing: border-box }\n[class*=\"ui-\"][hidden], ui-shell [hidden] { display: none }\n:where(.ui, [class*=\"ui-\"]) :focus-visible, [class*=\"ui-\"]:focus-visible { outline: 2px solid var(--ui-focus); outline-offset: 2px }\n.ui ::selection { background: color-mix(in srgb, var(--ui-accent) 24%, transparent) }\n/* A part with a ground of its own: the side of a shell has this, and anything else can. The tokens mean the side's in there. */\n.ui-side { color-scheme: var(--ui-side-scheme); background: var(--ui-side-ground); color: var(--ui-side-text);\n  --ui-surface: var(--ui-side-ground); --ui-field: var(--ui-side-field); --ui-button: var(--ui-side-field); --ui-card: var(--ui-side-field); --ui-text: var(--ui-side-text); --ui-soft: var(--ui-side-soft); --ui-line: var(--ui-side-line); --ui-button-edge: var(--ui-side-line); --ui-edge: var(--ui-side-edge);\n  --ui-accent: var(--ui-side-accent); --ui-on-accent: var(--ui-side-on-accent); --ui-focus: var(--ui-side-focus); --ui-hover: var(--ui-side-hover); --ui-picked: var(--ui-side-picked); --ui-on-picked: var(--ui-side-on-picked); --ui-soft-picked: var(--ui-side-soft-picked) }\n/* Read out and not shown. */\n.ui-unseen { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap }\n\n/* ---- Text ---- */\n.ui-head, .ui-title { margin: 0; font-family: var(--ui-font-head); text-wrap: balance; font-weight: var(--ui-weight-strong); line-height: 1.25; overflow-wrap: anywhere }\n.ui-head { font-size: var(--ui-size-head); font-weight: var(--ui-weight-head); letter-spacing: var(--ui-track-head); line-height: 1.15 } .ui-title { font-size: var(--ui-size-title) }\n.ui-soft { color: var(--ui-soft) } .ui-small { font-size: var(--ui-size-small) } .ui-bad { color: var(--ui-bad) }\n.ui-mono { font-family: var(--ui-mono); font-size: .93em }\n.ui-link { color: var(--ui-accent); text-underline-offset: 2px }\n/* Text that came as paragraphs, lists and code: an answer, a description, a help page. */\n.ui-prose { overflow-wrap: anywhere; text-wrap: pretty }\n.ui-prose > :first-child { margin-top: 0 } .ui-prose > :last-child { margin-bottom: 0 }\n.ui-prose :is(p, ul, ol, pre, blockquote, table) { margin: 0 0 .7em } .ui-prose :is(ul, ol) { padding-inline-start: 1.4em } .ui-prose li { margin: .2em 0 }\n.ui-prose :is(h1, h2, h3, h4) { margin: 1.1em 0 .4em; font-family: var(--ui-font-head); font-size: var(--ui-size-title); font-weight: var(--ui-weight-strong); line-height: 1.3 }\n.ui-prose blockquote { padding-inline-start: var(--ui-space-3); border-inline-start: 3px solid var(--ui-line); color: var(--ui-soft) }\n.ui-prose a { color: var(--ui-accent); text-underline-offset: 2px }\n.ui-prose code, .ui-code { font-family: var(--ui-mono); font-size: .92em } .ui-prose :not(pre) > code { padding: .1em .35em; border-radius: var(--ui-round-small); background: var(--ui-hover) }\n.ui-prose pre, .ui-code { padding: var(--ui-space-3) var(--ui-space-4); border-radius: var(--ui-round); background: var(--ui-code); overflow: auto; line-height: 1.55; tab-size: 2 }\n.ui-code { margin: 0; white-space: pre }\n.ui-key { display: inline-block; min-width: 1.7em; padding: 0 .4em; border: 1px solid var(--ui-line); border-bottom-width: 2px; border-radius: var(--ui-round-small); font: .86em/1.6 var(--ui-font); text-align: center }\n\n/* ---- Laying out ---- */\n.ui-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2) }\n.ui-stack { display: grid; gap: var(--ui-space-3); align-content: start } .ui-stack > * { min-width: 0 }\n.ui-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(236px, 100%), 1fr)); gap: var(--ui-space-3) }\n/* Across the top: a title, then what you can do. */\n.ui-bar { display: flex; align-items: center; gap: var(--ui-space-2); min-height: calc(var(--ui-size-control) + 18px); padding: var(--ui-space-2) var(--ui-space-4); border-bottom: var(--ui-line-width) solid var(--ui-line) }\n.ui-bar > .ui-title, .ui-grow { flex: 1; min-width: 0 } .ui-bar > .ui-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap }\n.ui-bar > .ui-title { flex-basis: 90px } .ui-bar > .ui-input { flex: 0 1 auto; min-width: 60px }\n\n/* ---- Buttons ---- */\n.ui-button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; flex: none; min-height: var(--ui-size-control); margin: 0; padding: 0 13px; border: var(--ui-line-width) solid var(--ui-button-edge); border-radius: var(--ui-round);\n  background: var(--ui-button); color: var(--ui-text); font: var(--ui-weight-control) var(--ui-size-text)/1.25 var(--ui-font); text-decoration: none; white-space: nowrap; cursor: pointer; user-select: none; -webkit-user-select: none; transition: background-color var(--ui-time), border-color var(--ui-time), translate var(--ui-time) }\n.ui-button:active:not(:disabled, [aria-disabled=true]) { translate: 0 1px }\n.ui-button:hover { background: linear-gradient(var(--ui-hover) 0 0) var(--ui-button) }\n.ui-button:where(:not(.ui-main)):where([aria-pressed=true], [aria-expanded=true]:not([data-ui-fold])) { background: linear-gradient(var(--ui-picked) 0 0) var(--ui-button); color: var(--ui-on-picked) }\n.ui-button.ui-main { background: var(--ui-accent); border-color: var(--ui-accent); color: var(--ui-on-accent) }\n.ui-button.ui-main:hover { background: color-mix(in srgb, var(--ui-accent) 86%, var(--ui-on-accent)) }\n.ui-button.ui-main[aria-pressed=true] { background: color-mix(in srgb, var(--ui-accent) 12%, var(--ui-page)); color: var(--ui-text) }\n.ui-button.ui-danger { color: var(--ui-bad) }\n.ui-button.ui-main.ui-danger { background: var(--ui-bad); border-color: var(--ui-bad); color: var(--ui-page) }\n.ui-button.ui-plain { background: none; border-color: transparent; color: var(--ui-soft); padding: 0 9px }\n.ui-button.ui-plain.ui-danger { color: var(--ui-bad) }\n.ui-button.ui-plain:hover { background: var(--ui-hover); color: var(--ui-text) } .ui-button.ui-plain.ui-danger:hover { color: var(--ui-bad) }\n.ui-button.ui-plain:where([aria-pressed=true], [aria-expanded=true]:not([data-ui-fold])) { background: var(--ui-picked); color: var(--ui-on-picked) }\n.ui-button.ui-only { width: var(--ui-size-control); padding: 0 }\n.ui-button:is(:disabled, [aria-disabled=true]) { opacity: .5; cursor: default }\n.ui-button[aria-busy=true]::before { content: \"\"; width: 1em; height: 1em; border: 2px solid; border-inline-end-color: transparent; border-radius: 50%; animation: ui-turn .8s linear infinite }\n@keyframes ui-turn { to { transform: rotate(1turn) } }\n\n/* ---- Fields ---- */\n.ui-input { display: block; width: 100%; min-width: 0; min-height: var(--ui-size-control); margin: 0; padding: 0 10px; border: var(--ui-line-width) solid var(--ui-edge); border-radius: var(--ui-round); background-color: var(--ui-field); color: var(--ui-text); font: var(--ui-size-text)/1.35 var(--ui-font) }\n.ui-input::placeholder { color: var(--ui-soft); opacity: 1 }\n.ui-input:focus-visible { outline-offset: -1px }\n.ui-input[aria-invalid=true] { border-color: var(--ui-bad) } .ui-input:disabled { opacity: .55 }\ntextarea.ui-input { padding: 8px 10px; resize: vertical; line-height: 1.45 }\nselect.ui-input { appearance: none; -webkit-appearance: none; width: auto; max-width: 100%; padding-inline-end: 30px; cursor: pointer; text-overflow: ellipsis;\n  background-image: linear-gradient(45deg, transparent 36%, var(--ui-soft) 38% 62%, transparent 64%), linear-gradient(-45deg, transparent 36%, var(--ui-soft) 38% 62%, transparent 64%); background-size: 5px 5px; background-repeat: no-repeat; background-position: right 16px top calc(50% + 1px), right 11px top calc(50% + 1px) }\nselect.ui-input option { background: var(--ui-field); color: var(--ui-text) }\nselect.ui-input:dir(rtl) { background-position: left 11px top calc(50% + 1px), left 16px top calc(50% + 1px) }\ninput[type=search].ui-input { appearance: none; -webkit-appearance: none } .ui-input.ui-mono { font-family: var(--ui-mono) }\nui-field { display: grid; gap: var(--ui-space-1); min-width: 0; align-content: start }\nui-field > label { font-weight: var(--ui-weight-control); font-size: var(--ui-size-text) } ui-field > small { color: var(--ui-soft); font-size: var(--ui-size-small) } ui-field > select.ui-input { width: 100% }\nui-field > [data-ui-error] { margin: 0; color: var(--ui-bad); font-size: var(--ui-size-small) }\n.ui-check { display: flex; align-items: flex-start; gap: 9px; padding: 5px 0; cursor: pointer } .ui-check small { display: block; color: var(--ui-soft); font-size: var(--ui-size-small) }\n.ui-check > input { flex: none; width: 16px; height: 16px; margin: calc((1em * var(--ui-leading) - 16px) / 2) 0 0; accent-color: var(--ui-accent) }\n.ui-group-of { min-width: 0; margin: 0; padding: 0; border: 0 } .ui-group-of > legend { padding: 0 0 var(--ui-space-1); font-weight: var(--ui-weight-control) }\n/* One of a few, all in sight. Radio buttons inside, so arrows, forms and screen readers know what it is. */\n.ui-segmented { display: inline-flex; min-width: 0; margin: 0; padding: 2px; border: 0; border-radius: calc(var(--ui-round) + 2px); background: color-mix(in srgb, var(--ui-text) 10%, transparent) }\n.ui-segmented > label { position: relative; display: grid; place-items: center; min-height: calc(var(--ui-size-control) - 4px); padding: 0 12px; border-radius: var(--ui-round); color: var(--ui-text); cursor: pointer; white-space: nowrap }\n.ui-segmented input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer }\n.ui-segmented > label:has(:checked) { background: var(--ui-field); box-shadow: 0 0 0 1px var(--ui-edge) } .ui-segmented > label:has(:focus-visible) { outline: 2px solid var(--ui-focus); outline-offset: 1px }\n\n/* ---- Rows to pick from ---- */\n.ui-list { margin: 0; padding: 0; list-style: none }\n.ui-item { display: flex; align-items: center; gap: 10px; width: 100%; min-height: calc(var(--ui-size-control) + 2px); margin: 0; padding: 5px 9px; border: 0; border-radius: var(--ui-round); background: none; color: var(--ui-text); font: var(--ui-size-text)/1.3 var(--ui-font); text-align: start; text-decoration: none; cursor: pointer }\n.ui-item:hover { background: var(--ui-hover) } .ui-item:focus-visible { outline-offset: -2px }\n.ui-item[aria-current]:not([aria-current=false]) { --ui-soft: var(--ui-soft-picked); background: var(--ui-picked); color: var(--ui-on-picked); font-weight: var(--ui-weight-strong) }\n.ui-item > ui-icon { color: var(--ui-soft) }\n.ui-item-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }\n.ui-item small { color: var(--ui-soft); font-size: var(--ui-size-small); font-weight: 400 } .ui-item-text > small { display: block; overflow: hidden; text-overflow: ellipsis }\n.ui-group > summary { list-style: none; font-weight: var(--ui-weight-strong) } .ui-group > summary::-webkit-details-marker { display: none }\n.ui-group > summary::before { content: \"\"; flex: none; width: 5px; height: 5px; margin: 0 2px; border: solid var(--ui-soft); border-width: 1.5px 1.5px 0 0; transform: rotate(45deg); transition: transform var(--ui-time) } .ui-group[open] > summary::before { transform: rotate(135deg) }\n.ui-group > summary:dir(rtl)::before { transform: rotate(-135deg) } .ui-group[open] > summary:dir(rtl)::before { transform: rotate(135deg) }\n.ui-group > .ui-list { margin-inline-start: 13px; padding-inline-start: 6px; border-inline-start: 1px solid var(--ui-line) }\n/* The side folded to a strip: what has no room is still read out. */\nui-shell[data-side=strip] [slot=side] :is(.ui-item-text, .ui-item > small, .ui-wide) { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%) }\nui-shell[data-side=strip] [slot=side] .ui-item { justify-content: center; padding: 5px 0 }\n\n/* ---- Tabs ---- */\nui-tabs { display: block; min-width: 0 }\nui-tabs > [role=tablist] { display: flex; gap: 2px; overflow-x: auto; scrollbar-width: none; border-bottom: var(--ui-line-width) solid var(--ui-line) }\nui-tabs > [role=tablist] > button { flex: none; min-height: var(--ui-size-control); margin: 0; padding: 0 10px; border: 0; border-bottom: 2px solid transparent; background: none; color: var(--ui-soft); font: var(--ui-weight-control) var(--ui-size-text)/1.25 var(--ui-font); cursor: pointer }\nui-tabs > [role=tablist] > button:hover { color: var(--ui-text) } ui-tabs > [role=tablist] > button:focus-visible { outline-offset: -2px; border-radius: var(--ui-round) }\nui-tabs > [role=tablist] > [aria-selected=true] { color: var(--ui-text); border-bottom-color: var(--ui-accent) }\nui-tabs[pills] > [role=tablist] { border: 0 } ui-tabs[pills] > [role=tablist] > button { min-height: calc(var(--ui-size-control) - 6px); border: 0; border-radius: var(--ui-round) } ui-tabs[pills] > [role=tablist] > [aria-selected=true] { background: var(--ui-picked); color: var(--ui-on-picked) }\nui-tabs > [data-tab] { padding-top: var(--ui-space-4) } ui-tabs > [hidden] { display: none }\n\n/* ---- Menu ---- */\nui-menu:not(:popover-open) { display: none }\nui-menu { position: fixed; inset: auto; margin: 0; min-width: 180px; max-width: min(340px, calc(100vw - 16px)); padding: 5px; border: var(--ui-frame) var(--ui-line); border-radius: var(--ui-round-card); background: var(--ui-field); color: var(--ui-text); box-shadow: var(--ui-shadow); overflow: auto; font: var(--ui-size-text)/1.3 var(--ui-font) }\nui-menu:not([data-placed]) { visibility: hidden }\nui-menu :is(button, a) { display: flex; align-items: center; gap: 9px; width: 100%; min-height: calc(var(--ui-size-control) - 2px); margin: 0; padding: 4px 10px; border: 0; border-radius: var(--ui-round-small); background: none; color: inherit; font: inherit; text-align: start; text-decoration: none; cursor: pointer }\nui-menu :is(button, a):is(:hover, :focus) { background: var(--ui-hover) } ui-menu :is(button, a):focus-visible { outline: 2px solid var(--ui-focus); outline-offset: -2px }\nui-menu :is(:disabled, [aria-disabled=true]) { opacity: .5; cursor: default } ui-menu .ui-danger { color: var(--ui-bad) } ui-menu ui-icon { color: var(--ui-soft) } ui-menu .ui-danger ui-icon { color: inherit }\nui-menu [aria-checked]::before { content: \"\"; flex: none; width: 5px; height: 10px; margin: -3px 4px 0 3px; transform: rotate(45deg) } ui-menu [aria-checked=true]::before { border: solid var(--ui-accent); border-width: 0 2px 2px 0; margin-inline: 2px 3px }\nui-menu hr { margin: 5px 8px; border: 0; border-top: 1px solid var(--ui-line) }\nui-menu [role=group][aria-label]::before { content: attr(aria-label); display: block; padding: 6px 10px 3px; color: var(--ui-soft); font-size: var(--ui-size-small) }\n\n/* ---- Dialog ---- */\n.ui-dialog { width: min(460px, calc(100vw - 24px)); max-width: none; max-height: calc(100dvh - 24px); padding: 20px; border: var(--ui-frame) var(--ui-line); border-radius: var(--ui-round-card); background: var(--ui-field); color: var(--ui-text); box-shadow: var(--ui-shadow); font: var(--ui-size-text)/var(--ui-leading) var(--ui-font); overflow: auto }\n.ui-dialog::backdrop { background: var(--ui-shade) }\n.ui-dialog form { display: grid; gap: var(--ui-space-4) } .ui-dialog p { margin: 0; overflow-wrap: anywhere }\n.ui-dialog footer { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--ui-space-2) }\n\n/* ---- Saying something ---- */\n.ui-notice { --tone: var(--ui-accent); display: flex; align-items: center; gap: var(--ui-space-3); padding: 9px 13px; border-radius: var(--ui-round); background: color-mix(in srgb, var(--tone) 11%, var(--ui-field)); color: var(--ui-text); overflow-wrap: anywhere }\n.ui-notice > ui-icon { color: var(--tone); align-self: flex-start; margin-top: calc((1em * var(--ui-leading) - var(--ui-size-icon)) / 2) } .ui-notice > .ui-button { min-height: calc(var(--ui-size-control) - 6px) }\n.ui-notice.ui-is-ok { --tone: var(--ui-ok) } .ui-notice.ui-is-wait { --tone: var(--ui-wait) } .ui-notice.ui-is-bad { --tone: var(--ui-bad) }\n.ui-toasts:popover-open { display: flex; flex-direction: column; align-items: center; gap: var(--ui-space-2) }\n.ui-toasts { position: fixed; inset: auto 0 18px; width: fit-content; height: max-content; max-width: min(520px, calc(100vw - 24px)); margin: 0 auto; padding: 0; border: 0; background: none; overflow: visible; font: var(--ui-size-text)/1.4 var(--ui-font) }\n.ui-toast { display: flex; align-items: center; gap: var(--ui-space-3); padding: 9px 10px 9px 15px; border-radius: var(--ui-round); background: var(--ui-text); color: var(--ui-page); box-shadow: var(--ui-shadow); overflow-wrap: anywhere }\n.ui-toast.ui-is-bad { background: light-dark(#8c1d15, #ffb4ab); color: light-dark(#ffffff, #3b0a06) }\n.ui-toast button { flex: none; min-height: 28px; margin: 0; padding: 0 9px; border: 0; border-radius: var(--ui-round-small); background: color-mix(in srgb, currentColor 16%, transparent); color: inherit; font: 600 var(--ui-size-small)/1 var(--ui-font); cursor: pointer } .ui-toast button:focus-visible { outline-color: currentColor }\n.ui-empty { display: grid; justify-items: center; gap: var(--ui-space-3); max-width: 44ch; margin: auto; padding: var(--ui-space-5); text-align: center } .ui-empty > * { margin: 0 } .ui-empty > p { color: var(--ui-soft) }\n\n/* ---- Small marks ---- */\n.ui-chip { --who: var(--ui-soft); display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-height: 24px; padding: 0 9px; border-radius: 99px; background: color-mix(in srgb, var(--who) var(--ui-chip), var(--ui-page)); color: var(--ui-text); font-size: var(--ui-size-small); white-space: nowrap }\n.ui-chip::before { content: \"\"; flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--who) } .ui-chip.ui-agent::before { border-radius: 2px } .ui-chip.ui-bare::before { content: none } .ui-chip small { color: var(--ui-soft); font-size: inherit }\n.ui-dot { display: inline-block; flex: none; width: 8px; height: 8px; border: 1.5px solid var(--ui-soft); border-radius: 50% }\n.ui-dot.ui-is-ok { background: var(--ui-ok); border-color: var(--ui-ok) } .ui-dot.ui-is-wait { background: var(--ui-wait); border-color: var(--ui-wait) } .ui-dot.ui-is-bad { background: var(--ui-bad); border-color: var(--ui-bad) }\n\n/* ---- Showing things ---- */\n.ui-card { position: relative; display: grid; gap: var(--ui-space-3); align-content: start; padding: var(--ui-space-4); border: var(--ui-frame) var(--ui-line); border-radius: var(--ui-round-card); background: var(--ui-card) } .ui-card > * { min-width: 0; margin: 0 } .ui-card .ui-cover + small { display: block; font-size: var(--ui-size-small) }\n/* The link or button with this class reaches over the whole card. Others in the card lie on top of it. */\n.ui-card .ui-cover { padding: 0; border: 0; background: none; color: inherit; text-align: start; text-decoration: none; cursor: pointer } .ui-card .ui-cover:not(.ui-title) { font: inherit } .ui-card .ui-cover::after { content: \"\"; position: absolute; inset: 0; border-radius: inherit; border-radius: var(--ui-round-card) }\n.ui-card .ui-cover:focus-visible { outline: 0 } .ui-card .ui-cover:focus-visible::after { outline: 2px solid var(--ui-focus); outline-offset: 1px } .ui-card:has(.ui-cover:hover) { background: linear-gradient(var(--ui-hover) 0 0) var(--ui-card) } .ui-card .ui-button { position: relative }\n.ui-facts { display: grid; grid-template-columns: minmax(80px, auto) minmax(0, 1fr); gap: 6px var(--ui-space-4); margin: 0 } .ui-facts dt { color: var(--ui-soft) } .ui-facts dd { margin: 0; overflow-wrap: anywhere }\n.ui-table { width: 100%; border-collapse: collapse } .ui-table :is(th, td) { padding: 7px 12px 7px 0; border-bottom: 1px solid var(--ui-line); text-align: start; vertical-align: top; overflow-wrap: anywhere } .ui-table th { color: var(--ui-soft); font-size: var(--ui-size-small); font-weight: 400 } .ui-table .ui-number { text-align: end; font-variant-numeric: tabular-nums }\n\n/* ---- A conversation ---- */\n.ui-message { display: grid; gap: 3px; min-width: 0; overflow-wrap: anywhere } .ui-message > * { min-width: 0; margin: 0 } .ui-message > header { display: flex; align-items: center; gap: 7px; font-weight: var(--ui-weight-strong) } .ui-message > header small { color: var(--ui-soft); font-size: var(--ui-size-small); font-weight: 400 }\n.ui-message > p { white-space: pre-wrap } .ui-message > .ui-row { margin-top: 6px }\n.ui-message.ui-mine { justify-self: end; max-width: 88%; padding: 8px 12px; border-radius: var(--ui-round-card); background: var(--ui-mine); color: var(--ui-on-mine) }\n.ui-working { display: flex; align-items: center; gap: 8px; margin: 0; color: var(--ui-soft) } .ui-working::before { content: \"\"; flex: none; width: 8px; height: 8px; border-radius: 2px; background: var(--ui-accent); animation: ui-breathe 1.1s ease-in-out infinite alternate }\n@keyframes ui-breathe { to { opacity: .25 } }\nui-composer > textarea { display: block; width: 100%; min-height: 0; max-height: min(40vh, 260px); margin: 0; padding: 9px 11px 3px; border: 0; outline: 0; background: none; color: var(--ui-text); font: var(--ui-size-text)/1.45 var(--ui-font); resize: none; field-sizing: content }\nui-composer > textarea::placeholder { color: var(--ui-soft); opacity: 1 } :is(ui-composer) > textarea:focus-visible { outline: 0 }\n\n/* Nothing jumps: what needs its script keeps out of the way until that has come. */\nui-panel:not(:defined), ui-menu:not(:defined) { display: none }\n\n/* A finger needs more room than a mouse, and a phone zooms in on a field with small text. */\n@media (pointer: coarse) {\n  :root:root { --ui-size-control: var(--ui-size-touch) } /* twice, so that a look that comes later has no say in it */\n  .ui-input, ui-composer > textarea { font-size: max(16px, var(--ui-size-text)) }\n}\n@media (prefers-reduced-motion: reduce) { .ui-button[aria-busy=true]::before, .ui-working::before { animation: none } }\n/* With colors that the reader has chosen, a fill alone says nothing. */\n@media (forced-colors: active) {\n  .ui-item[aria-current]:not([aria-current=false]), .ui-segmented > label:has(:checked), .ui-button[aria-pressed=true], ui-tabs [aria-selected=true] { outline: 2px solid Highlight; outline-offset: -2px }\n  .ui-dot, .ui-chip::before, .ui-working::before { forced-color-adjust: none }\n}\n";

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
    styled(root, `:host{display:inline-block;flex:none;width:var(--ui-size-icon,18px);height:var(--ui-size-icon,18px)}:host([hidden]){display:none}svg{display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:var(--ui-icon-line,1.7);stroke-linecap:round;stroke-linejoin:round}`);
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
    this.#path.style.strokeWidth = this.name === "more" ? "2.6" : "";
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

// A message that goes away by itself. Nothing in it may be the only place where something is said or can be done.

let region = null;
/** Over everything, and inside an open dialog, since the browser shuts off all that is outside it. */
function place() {
  region ??= h("div", { class: "ui-toasts", popover: "manual", role: "status", "aria-live": "polite" });
  const home = [...document.querySelectorAll("dialog:modal")].at(-1) ?? document.body;
  if (region.parentNode !== home) home.append(region);
  if (region.matches(":popover-open")) region.hidePopover();
  region.showPopover();
}

/** toast("Moved.", { action: { label: "Undo", run } }). tone: "bad" for what went wrong. Returns a function that takes it away. */
function toast(text, { tone, action, time = action || tone === "bad" ? 10_000 : 5_000 } = {}) {
  let timer = 0;
  const away = () => {
    clearTimeout(timer);
    const back = el.contains(document.activeElement);
    el.remove();
    if (back) region.querySelector("button")?.focus();
    if (!region.childElementCount && region.isConnected) region.hidePopover();
  };
  const wait = () => { clearTimeout(timer); if (Number.isFinite(time)) timer = setTimeout(away, time); };
  const hold = () => clearTimeout(timer);
  const el = h("div", { class: `ui-toast${tone ? ` ui-is-${tone}` : ""}`, role: tone === "bad" ? "alert" : null, onpointerenter: hold, onpointerleave: wait, onfocusin: hold, onfocusout: wait },
    h("span", {}, text),
    action && h("button", { type: "button", onclick: () => { away(); action.run(); } }, action.label),
    (action || tone === "bad") && h("button", { type: "button", "aria-label": "Close", onclick: away }, "✕"));
  place();
  // A screen reader hears what changes in a region that is there already, so the first one waits for it.
  setTimeout(() => { region.append(el); while (region.childElementCount > 3) region.firstElementChild.remove(); });
  wait();
  return away;
}

// A face for a person, an agent or an app: its picture, or its first letter on a color that stays the same for the name.

class Avatar extends Base {
  static observedAttributes = ["name", "src"];
  #face;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    styled(root, `:host{display:inline-grid;flex:none;width:var(--ui-avatar,26px);height:var(--ui-avatar,26px);border-radius:var(--ui-round-person,50%);overflow:hidden;user-select:none;-webkit-user-select:none}:host([hidden]){display:none}:host([kind=agent]),:host([kind=app]){border-radius:var(--ui-round-agent,24%)}
span{display:grid;place-items:center;font:var(--ui-weight-strong,600) calc(var(--ui-avatar,26px)*.46)/1 var(--ui-font,system-ui);color:color-mix(in srgb,var(--who) var(--ui-face-letter,100%),var(--ui-page,Canvas));background:color-mix(in srgb,var(--who) var(--ui-face,17%),var(--ui-page,Canvas))}img{width:100%;height:100%;object-fit:cover}`);
    this.#face = root;
  }
  connectedCallback() { catchUp(this, "name", "src", "kind"); this.#draw(); }
  attributeChangedCallback() { if (this.isConnected) this.#draw(); }
  #draw(src = this.src) {
    if (src) return this.#face.replaceChildren(h("img", { src, alt: "", onerror: () => this.#draw("") }));
    const letter = [...this.name.trim()][0]?.toLocaleUpperCase() ?? "?";
    this.#face.replaceChildren(h("span", { "aria-hidden": true, style: { "--who": colorOf(this.name) } }, letter));
  }
}
reflect(Avatar, { name: words("name"), src: words("src"), kind: words("kind", "person") });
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

// Tabs. You write the buttons and, if you like, the parts they show. Arrows, Home and End move between them.

class Tabs extends Base {
  static observedAttributes = ["selected"];
  #watch;
  connectedCallback() {
    this.#watch ??= new MutationObserver(() => this.#tie());
    this.#watch.observe(this, { childList: true, subtree: true });
    this.addEventListener("click", this);
    this.addEventListener("keydown", this);
    catchUp(this, "selected");
    this.#tie();
  }
  disconnectedCallback() { this.#watch.disconnect(); this.removeEventListener("click", this); this.removeEventListener("keydown", this); }
  attributeChangedCallback() { if (this.isConnected) this.#tie(); }
  get #buttons() { return [...this.querySelectorAll(":scope > [role=tablist] > button")]; }
  /** Never adds, moves or removes anything of yours, only says what each thing is. */
  #tie() {
    const buttons = this.#buttons, set = (el, name, value) => { if (el.getAttribute(name) !== value) el.setAttribute(name, value); };
    const on = buttons.find((b) => b.value === this.selected) ?? buttons[0];
    for (const b of buttons) {
      set(b, "type", "button"); set(b, "role", "tab"); set(b, "aria-selected", String(b === on)); set(b, "tabindex", b === on ? "0" : "-1");
      const shows = this.querySelector(`:scope > [data-tab="${CSS.escape(b.value)}"]`);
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

// A menu on a button. You write the buttons or links in it. It opens under the button that `for` names, or over it where there is no room.

class Menu extends Base {
  static observedAttributes = ["for"];
  #button = null; #inside = false; #first = null; #watch; #typed = ""; #timer = 0;
  #move = (e) => { if (!this.contains(e?.target)) this.#place(); };
  connectedCallback() {
    catchUp(this, "for", "align");
    if (!this.hasAttribute("popover")) this.setAttribute("popover", "auto");
    if (!this.hasAttribute("role")) this.setAttribute("role", "menu");
    this.#watch ??= new MutationObserver(() => this.#tie());
    this.#watch.observe(this, { childList: true, subtree: true });
    for (const type of ["beforetoggle", "toggle", "click", "keydown"]) this.addEventListener(type, this);
    this.#tie();
    // The button may come later in the page than the menu.
    queueMicrotask(() => this.#find());
  }
  disconnectedCallback() { this.#watch.disconnect(); this.#stay(); this.#leave(); for (const type of ["beforetoggle", "toggle", "click", "keydown"]) this.removeEventListener(type, this); }
  attributeChangedCallback() { if (this.isConnected) this.#find(); }

  /** The button it belongs to. Set it yourself if it has no id. */
  get button() { if (!this.#button?.isConnected) this.#find(); return this.#button; }
  set button(el) {
    if (el === this.#button) return;
    this.#leave();
    this.#button = el;
    if (!el) return;
    el.popoverTargetElement = this; // the browser opens and closes it, so a click on the button of an open menu closes it
    el.setAttribute("aria-haspopup", "menu");
    el.setAttribute("aria-expanded", String(this.open));
    if (!this.hasAttribute("aria-label")) this.setAttribute("aria-labelledby", idOf(el));
    el.addEventListener("keydown", this);
  }
  get open() { return this.matches(":popover-open"); }
  show() { if (!this.open) this.showPopover(); }
  close() { if (this.open) this.hidePopover(); }

  #leave() { if (!this.#button) return; this.#button.removeEventListener("keydown", this); this.#button.popoverTargetElement = null; this.#button = null; }
  #find() { if (this.isConnected && this.for) { const el = this.getRootNode().getElementById?.(this.for); if (el) this.button = el; } }
  get #items() { return [...this.querySelectorAll("button, a[href]")].filter((el) => !el.disabled && el.getAttribute("aria-disabled") !== "true" && !el.hidden); }
  #tie() {
    for (const el of this.querySelectorAll("button, a[href]")) {
      const role = !el.hasAttribute("aria-checked") ? "menuitem" : el.closest("[role=group]") && this.contains(el.closest("[role=group]")) ? "menuitemradio" : "menuitemcheckbox";
      if (el.getAttribute("role") !== role) el.setAttribute("role", role);
      if (el.tabIndex !== -1) el.tabIndex = -1;
      if (el.localName === "button" && !el.hasAttribute("type")) el.type = "button";
    }
    if (this.open) this.#place();
  }
  #place() {
    const at = this.button?.getBoundingClientRect();
    if (!at) return this.setAttribute("data-placed", "");
    const gap = 5, edge = 8;
    this.style.maxHeight = "";
    const { width, height } = this.getBoundingClientRect(), below = innerHeight - at.bottom - gap - edge, above = at.top - gap - edge;
    const under = height <= below || below >= above, most = Math.max(under ? below : above, 80), tall = Math.min(height, most);
    const left = (this.align === "end") !== isRtl(this) ? at.right - width : at.left;
    if (height > most) this.style.maxHeight = `${most}px`;
    this.style.top = `${under ? at.bottom + gap : at.top - gap - tall}px`;
    this.style.left = `${Math.max(edge, Math.min(left, document.documentElement.clientWidth - width - edge))}px`;
    this.setAttribute("data-placed", "");
  }
  #follow() { addEventListener("scroll", this.#move, { capture: true, passive: true }); addEventListener("resize", this.#move); }
  #stay() { removeEventListener("scroll", this.#move, { capture: true }); removeEventListener("resize", this.#move); }

  handleEvent(e) {
    if (e.type === "beforetoggle") {
      if (e.newState === "closed") this.#inside = this.matches(":focus-within"); else say(this, "ui-open");
    } else if (e.type === "toggle") {
      const open = e.newState === "open";
      this.#button?.setAttribute("aria-expanded", String(open));
      if (open) {
        this.#follow();
        this.#place();
        const items = this.#items;
        (this.#first === "last" ? items.at(-1) : items.find((el) => el.getAttribute("aria-checked") === "true") ?? items[0])?.focus({ preventScroll: false });
      } else {
        this.#stay();
        this.removeAttribute("data-placed");
        // Back to the button, unless what was chosen has taken the keyboard somewhere else.
        const now = this.getRootNode().activeElement;
        if (this.#inside && (!now || now === document.body || this.contains(now))) this.#button?.focus({ preventScroll: true });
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
    if (e.currentTarget === this.#button) {
      if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || this.open) return;
      e.preventDefault();
      this.#first = e.key === "ArrowUp" ? "last" : null;
      return this.show();
    }
    if (e.key === "Tab") { this.#button?.focus(); this.close(); return; } // and the browser goes on from there
    const items = this.#items, now = items.find((el) => el === this.getRootNode().activeElement);
    let next = step(e.key, items, now);
    if (!next && e.key.length === 1 && (e.key !== " " || this.#typed)) {
      clearTimeout(this.#timer);
      this.#timer = setTimeout(() => { this.#typed = ""; }, 600);
      this.#typed += e.key.toLocaleLowerCase();
      const from = this.#typed.length > 1 ? items.indexOf(now) : items.indexOf(now) + 1;
      next = [...items.slice(from), ...items.slice(0, from)].find((el) => el.textContent.trim().toLocaleLowerCase().startsWith(this.#typed));
      if (e.key === " ") e.preventDefault();
    } else if (next) e.preventDefault();
    next?.focus();
  }
}
reflect(Menu, { for: words("for"), align: words("align", "start") });
define("ui-menu", Menu);

// A part of the page with a title that opens and closes: beside the page in a shell, or floating over its corner.

class Panel extends Base {
  static observedAttributes = ["open", "heading", "close-label"];
  #title; #close; #body; #before = null;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    styled(root, `*{box-sizing:border-box}:host{display:none;flex-direction:column;width:var(--ui-panel,360px);max-width:100%;height:100%;min-height:0;background:var(--ui-page);color:var(--ui-text);font:var(--ui-size-text)/var(--ui-leading) var(--ui-font);border-inline-start:var(--ui-line-width) solid var(--ui-line)}
:host([open]){display:flex}:host([hidden]){display:none}
:host([float]){position:fixed;z-index:20;inset:auto 18px 18px auto;width:min(var(--ui-panel,360px) + 20px,calc(100vw - 24px));height:min(620px,calc(100dvh - 36px));border:var(--ui-frame) var(--ui-line);border-radius:var(--ui-round-card);box-shadow:var(--ui-shadow);overflow:hidden}
:host([float]:dir(rtl)){inset:auto auto 18px 18px}@media(max-width:560px){:host([float]){inset:0;width:100vw;max-width:none;height:100dvh;border:0;border-radius:0}}
#head{display:flex;align-items:center;gap:4px;flex:none;min-height:calc(var(--ui-size-control) + 18px);padding:8px 8px 8px 16px}#head:dir(rtl){padding:8px 16px 8px 8px}h2{flex:1;min-width:0;margin:0;font-family:var(--ui-font-head);font-size:var(--ui-size-title);font-weight:var(--ui-weight-strong);line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#body{flex:1;min-height:0;overflow:auto;padding:0 16px 16px}:host([flush]) #body{display:flex;flex-direction:column;overflow:hidden;padding:0}:host([flush]) ::slotted(:not([slot])){flex:1;min-height:0}
#foot{flex:none}::slotted([slot=footer]){margin:0 12px 12px}`);
    this.#title = h("h2");
    this.#close = h("button", { type: "button", class: "ui-button ui-plain ui-only", onclick: () => this.close() }, icon("close"));
    this.#body = h("div", { id: "body" }, h("slot"));
    root.append(h("div", { id: "head" }, this.#title, h("slot", { name: "actions" }), this.#close), this.#body, h("div", { id: "foot" }, h("slot", { name: "footer" })));
    this.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || e.defaultPrevented || e.isComposing) return;
      e.preventDefault();
      this.close();
    });
  }
  connectedCallback() {
    catchUp(this, "heading", "open", "float", "flush");
    if (!this.hasAttribute("role")) this.setAttribute("role", "region");
    this.attributeChangedCallback("heading");
  }
  attributeChangedCallback(name, was, now) {
    if (name === "open") { if (!this.isConnected || (was === null) === (now === null)) return; say(this, now === null ? "ui-close" : "ui-open"); return; }
    if (!this.isConnected) return;
    this.#title.textContent = this.heading;
    this.#close.setAttribute("aria-label", this.getAttribute("close-label") ?? "Close");
    this.setAttribute("aria-label", this.heading);
  }
  /** Opens it and puts the keyboard in it: on what has autofocus, or else on its first field, or on Close. */
  show() {
    if (!this.open) { this.#before = focused(); this.open = true; }
    (this.querySelector("[autofocus]") ?? this.querySelector("textarea, input:not([type=hidden]), select") ?? this.#close).focus();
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
reflect(Panel, { heading: words("heading"), open: flag("open"), float: flag("float"), flush: flag("flush") });
define("ui-panel", Panel);

// The frame of an app: a side that folds away, the main part, and room for a panel. On a narrow screen the side and the panel lie over the main part.

class Shell extends Base {
  static observedAttributes = ["folded", "fold"];
  #side; #main; #panel; #narrow = false; #drawer = false; #size; #opener = null; #slots;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    styled(root, `*{box-sizing:border-box}:host{display:block;height:100%;min-height:0;color:var(--ui-text)}:host([hidden]){display:none}
#all{position:relative;display:grid;grid-template:minmax(0,1fr)/auto minmax(0,1fr) auto;height:100%;overflow:hidden}
#side{grid-area:1/1;width:var(--ui-side,264px);min-height:0;overflow:auto;border-inline-end:var(--ui-line-width) solid var(--ui-line)}#main,#panel{min-width:0;min-height:0}#panel{grid-area:1/3;pointer-events:none}::slotted([slot=panel]){pointer-events:auto}#main{grid-area:1/2;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr)}::slotted(*){box-sizing:border-box}::slotted([slot=side]){min-height:100%}
#shade{display:none;position:absolute;inset:0;z-index:3;background:var(--ui-shade)}
:host([data-side=none]) #side{display:none}:host([data-side=strip]) #side{grid-area:1/1;width:64px;scrollbar-width:none}
.over #panel{grid-area:auto;position:absolute;z-index:2;inset-block:0;inset-inline-end:0;max-width:100%}.over ::slotted([slot=panel]){box-shadow:var(--ui-shadow)}
.narrow #side{grid-area:auto;position:absolute;z-index:4;inset-block:0;inset-inline-start:0;width:min(var(--ui-side,264px) + 20px,86%);box-shadow:var(--ui-shadow)}.narrow.drawer #shade{display:block}.narrow #panel{inset-inline:0}.narrow ::slotted([slot=panel]){--ui-panel:100%}`);
    this.#slots = { side: h("slot", { name: "side" }), panel: h("slot", { name: "panel" }) };
    this.#side = h("div", { id: "side", class: "ui-side", part: "side" }, this.#slots.side);
    this.#main = h("div", { id: "main" }, h("slot"));
    this.#panel = h("div", { id: "panel" }, this.#slots.panel);
    root.append(h("div", { id: "all" }, this.#side, this.#main, this.#panel, h("div", { id: "shade", onclick: () => this.#shut() })));
    this.addEventListener("click", (e) => {
      const button = e.composedPath().find((el) => el.matches?.("[data-ui-fold]"));
      if (button) { this.#opener = button; this.toggle(); } else if (this.#drawer && e.composedPath().some((el) => el.matches?.("a[href], button.ui-item"))) this.#shut();
    });
    this.addEventListener("keydown", (e) => { if (e.key === "Escape" && this.#drawer && !e.defaultPrevented) { e.preventDefault(); this.#shut(); } });
    this.#slots.side.addEventListener("slotchange", () => this.#draw());
  }
  connectedCallback() {
    catchUp(this, "folded", "fold", "remember");
    if (this.remember) try { const was = localStorage.getItem(`ui-shell:${this.remember}`); if (was !== null) this.folded = was === "1"; } catch { /* then it starts as written */ }
    this.#size ??= new ResizeObserver(([{ contentRect: { width } }]) => this.#fit(width));
    this.#size.observe(this);
    this.#fit(this.clientWidth);
  }
  disconnectedCallback() { this.#size.disconnect(); }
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
    if (narrow !== this.#narrow) { this.#narrow = narrow; if (!narrow) this.#open(false); }
    this.#draw();
  }
  #open(on) { this.#drawer = on; this.#side.parentNode.classList.toggle("drawer", on); this.#main.inert = this.#panel.inert = on; this.#draw(); }
  #pull() { this.#open(true); (this.querySelector("[slot=side] [aria-current]:not([aria-current=false])") ?? this.querySelector("[slot=side] :is(a, button, input)"))?.focus(); }
  #shut() { if (!this.#drawer) return; const back = this.querySelector("[slot=side]")?.matches(":focus-within"); this.#open(false); if (back) (this.#opener?.isConnected && this.#opener.checkVisibility() ? this.#opener : this.querySelector("[data-ui-fold]"))?.focus(); }
  #draw() {
    const there = this.#slots.side.assignedElements().length > 0;
    const shows = !there ? "none" : this.#narrow ? (this.#drawer ? "open" : "none") : !this.folded ? "open" : this.fold === "strip" ? "strip" : "none";
    const lost = shows === "none" && this.querySelector("[slot=side]")?.matches(":focus-within");
    if (this.getAttribute("data-side") !== shows) this.setAttribute("data-side", shows);
    for (const b of this.querySelectorAll("[data-ui-fold]")) b.setAttribute("aria-expanded", String(shows === "open"));
    if (lost) [...this.querySelectorAll("[data-ui-fold]")].find((b) => !b.closest("[slot=side]"))?.focus();
  }
}
reflect(Shell, { folded: flag("folded"), fold: words("fold", "away"), remember: words("remember") });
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
#jump{position:absolute;bottom:10px;left:50%;translate:-50% 0;border-radius:50%;box-shadow:var(--ui-shadow)}`);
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
    styled(root, `*{box-sizing:border-box}:host{display:block;min-width:0}:host([hidden]){display:none}#frame{border:var(--ui-line-width) solid var(--ui-edge);border-radius:var(--ui-round-card);background:var(--ui-field)}#frame.on{outline:2px solid var(--ui-focus);outline-offset:-1px}
::slotted([slot=about]){margin:8px 8px 0}#row{display:flex;align-items:center;gap:4px;padding:5px}#row i{flex:1}#row .ui-main{border-radius:calc(var(--ui-round-card) - 4px)}#row .ui-main[aria-disabled=true]{opacity:1;background:color-mix(in srgb,var(--ui-text) 9%,transparent);border-color:transparent;color:var(--ui-soft)}:host([disabled]) #frame{opacity:.55}`);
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

export { ask, colorOf, defineIcons, h, icon, iconNames, toast, useStyles };
