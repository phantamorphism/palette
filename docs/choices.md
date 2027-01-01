# Why it is like this

The aim: one base UI library for all the projects, on standard web technology, light, without dependencies, and with React possible but not needed. [Elanor](https://github.com/earendil-works/elanor) was the example. The rest below was chosen while building, and can be chosen again.

## How it is made

- **HTML first, elements second.** A `<button>` with a class already works in forms, with labels, with the keyboard and in React. A `<ui-button>` would have to earn all that back. So elements exist only for behavior that browsers lack.
- **Two elements can be had alone**, `ui-icon` and `ui-tabs`, because drawings in frames wanted just those. Each is a file of its own that carries what it is made with, so it stays one file and no order of loading.
- **Your content stays in the page.** What you put in an element isn't copied into its shadow root, so your CSS, ids and React go on working. Only the library's own frame is in there.
- **Tokens are written in CSS**, with `light-dark()`, as artifacts and Cell already did. Elanor keeps them as JSON and compiles them. That pays off with a design tool to feed, and there is none here.
- **No cascade layers.** The projects have rules for plain `button` and `input`, and those would win over a layer. A single class wins over them, so a page can move over piece by piece. A class of the page's own that comes later still wins over ours.
- **One script, one stylesheet, committed.** `build.js` only puts files one after the other, in plain Node. Nobody who uses the library runs it.
- **The prefix is `ui-`**, and not the library's name, because it is what people and agents have to type and read all day.
- **Examples are the documentation.** `examples/parts/` is what the page shows, what the tests try and what `dist/llms.txt` tells an agent, so they can't disagree.

## How it looks

It comes from one real screen, the Artifacts viewer, that was designed first. What a library can share of it is here.

- **What you work on is the brightest thing.** It lies as a sheet on a slightly darker ground, and the side and the chat are on the ground. So there are hardly any lines between the parts.
- **Controls are small and quiet**: 28 high, 13 in size, no fill until they are pointed at. Under a finger they are 44, whatever the design drew.
- **Ink for what is chosen, orange for the agent.** The main button is ink. Orange says that an agent is there or at work, and nothing else uses it.
- **A serif for the head of a document**, and the plain letters for everything around it.
- **Three round corners and a sharp one** where somebody speaks: a message of yours, the agent's face, the name on what it writes.
- **Things move from where they come**, quickly, and not at all for whoever asked their system for less motion.
- **The values are mostly other people's.** The colors are Radix Colors and the sizes start from Radix Themes, because those were tried on far more screens than these. What differs is darker than theirs where text or the edge of a field couldn't be seen well enough.

## The first set, and why each is in it

| Piece | Why |
|---|---|
| Button, icon button, icon | in all three projects |
| Field, checkbox, one of a few | in artifacts and Cell, without the ties that a screen reader needs |
| List with groups, bar, shell that folds | the frame of all three |
| Menu | System models has one without keys, and artifacts has eight buttons in a bar that want one |
| Tabs | in Cell, without arrow keys |
| Dialog that asks | in Cell. The other two get by without one |
| Panel, beside or floating | artifacts and System models have the first, and the chat wants both |
| Find, ask bar, who changed what | in the viewer, and every project has things to go to and an agent that changes them |
| Tip | buttons with only a drawing need their name in sight |
| Toast, notice, nothing here yet | at least two projects each |
| Chip, dot, face, card, facts, table, prose | small, and everybody drew their own |
| Message, log, composer | for the chat. Cell's logs need the same log |

## Added since

Each was asked for by a project that uses this. Where a piece was there already, it learned one thing more, and only the select is an element of its own.

| Piece | Why it is like this |
|---|---|
| Select that explains | A browser's list shows names only. The `select` stays yours and keeps the value, so forms, labels, React and a page without the script go on as before, and only the list is drawn here |
| Panel on a button | It is the panel, small, and not a third thing between a menu and a panel. A menu holds things to do, a panel holds anything |
| Tabs in a panel's head | They stand where the title was, since both would say the same. The title is still read out |
| Buttons in one | It looks like one of a few, so it is the same class. What is in it says which it is: radio buttons choose, buttons do |
| Tools over a drawing | A class, because Tab and a name for the group are enough for a few buttons. Where it lies is up to the page |
| More rows in find | A second function, and not a place in the list as a number, since only the page knows how its rows go on |
| A face in a given color | An attribute, and not `--who`, because a face inside something that has `--who` for another name would have changed |

## Not in it, on purpose

- **Markdown.** Turning an agent's text into elements safely is work of its own, and belongs in the chat or beside this. `ui-prose` styles what comes out.
- **Select with search, date, slider, tree, drag and drop, virtual lists.** Nothing here needs them yet.
- **The comments beside a document, its outline and its history.** They know what a document is, so they stay in Artifacts.
- **A chat.** That is chat-component. This has the pieces it is made of.

## Not done

- No project uses it yet. Moving artifacts, System models and Cell over comes later.
- It isn't on npm.
- Nobody has listened to it with a screen reader. axe finds nothing, which isn't the same.
