# Why it is like this

The aim: one base UI library for all the projects, on standard web technology, light, without dependencies, and with React possible but not needed. [Elanor](https://github.com/earendil-works/elanor) was the example. The rest below was chosen while building, and can be chosen again.

## How it is made

- **HTML first, elements second.** A `<button>` with a class already works in forms, with labels, with the keyboard and in React. A `<ui-button>` would have to earn all that back. So elements exist only for behavior that browsers lack.
- **Your content stays in the page.** What you put in an element isn't copied into its shadow root, so your CSS, ids and React go on working. Only the library's own frame is in there.
- **Tokens are written in CSS**, with `light-dark()`, as artifacts and Cell already did. Elanor keeps them as JSON and compiles them. That pays off with a design tool to feed, and there is none here.
- **No cascade layers.** The projects have rules for plain `button` and `input`, and those would win over a layer. A single class wins over them, so a page can move over piece by piece. A class of the page's own that comes later still wins over ours.
- **One script, one stylesheet, committed.** `build.js` only puts files one after the other, in plain Node. Nobody who uses the library runs it.
- **The prefix is `ui-`**, and not the library's name, because it is what people and agents have to type and read all day.
- **Examples are the documentation.** `examples/parts/` is what the page shows, what the tests try and what `dist/llms.txt` tells an agent, so they can't disagree.

## The brands

Palette without a look is quiet on purpose, and says nothing about who made it. `looks/` has three brands to choose from. They are the same elements and the same classes, and only tokens differ. `examples/brands.html` shows one page in each.

| | Signal | Gouache | Atlas |
|---|---|---|---|
| Comes from | road signs | a box of paint | a plate from an atlas |
| For | tools that people work in all day | the chat, people and agents together | documents, systems, long answers |
| Color | black on yellow | pink, green, aubergine | a deep sea and the color of land |
| Letters | Overpass, after American road signs | Parkinsans, round and heavy | Piazzolla, a serif, also on buttons |
| Shape | square, lines of 2px | round, 14 to 22px | nearly square, a double line around cards |
| Faces | solid | solid | tinted, like print |

- **A person is round and an agent is square**, in every brand. That was there already, too small to notice, and it is the one thing that is Palette's own. The mark on the examples is made of the two.
- **The side carries the color**, because every project has one. So it has tokens of its own, and what stands in it takes them over.
- **The letters come along**, 30 to 33 KB for a brand, because the system's letters look like the system. Nobody loads them who doesn't use that brand. They hold Latin letters for western Europe: others fall back on the system's.
- **What tokens can't do:** another layout, another set of icons, or drawings. Checkboxes and radio buttons stay the browser's own, in the brand's color.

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
| Toast, notice, nothing here yet | at least two projects each |
| Chip, dot, face, card, facts, table, prose | small, and everybody drew their own |
| Message, log, composer | for the chat. Cell's logs need the same log |

## Not in it, on purpose

- **Markdown.** Turning an agent's text into elements safely is work of its own, and belongs in the chat or beside this. `ui-prose` styles what comes out.
- **Tooltip, select with search, date, slider, tree, drag and drop, virtual lists.** Nothing here needs them yet.
- **A chat.** That is chat-component. This has the pieces it is made of.

## Not done

- No project uses it yet. Moving artifacts, System models and Cell over comes later.
- It isn't on npm.
- Nobody has listened to it with a screen reader. axe finds nothing, which isn't the same.
