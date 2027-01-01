# Palette

A base for user interfaces that every project here can share: tokens, styles for plain HTML, and a few elements for what browsers lack. Standard web technology, no framework, no dependencies, and no build to use it.

```html
<link rel="stylesheet" href="palette.css">
<script type="module" src="palette.js"></script>
```

## See it

```sh
npm start
```

Open http://localhost:8780. It needs Node 20.19 or later and nothing installed. It is one process, only this computer can reach it, and Ctrl+C ends it. `PORT=8781 npm start` takes another port.

Choose a look at the top: its own, or those of artifacts, Cell and System models. **Workspace** is a whole page made with it, with documents and a chat that is beside the page or floats.

### In Cell

Cell, from [workerd-desktop](https://github.com/phantamorphism/workerd-desktop), shows the same pages as an app. Add this folder there, or run `cell .` here. Nothing has to be installed or built first. After a change, `npm run build` here and **Restart** in the app's settings.

## Read on

| | |
|---|---|
| [docs/use.md](docs/use.md) | How to use it, in a page or a part of one, in a shadow root and with React |
| [dist/llms.txt](dist/llms.txt) | Everything in one file for an agent: the rules, the tokens and every example |
| [docs/choices.md](docs/choices.md) | Why it is like this, and what it leaves out |
| [docs/changes.md](docs/changes.md) | What changed, name by name |
| [docs/inventory.md](docs/inventory.md) | What the three projects had before |
| [AGENTS.md](AGENTS.md) | Changing it |

MIT licence. The colors come from Radix Colors, the sizes from Radix Themes, the icons from Phosphor and the letters are Geist: their licences are in [licenses/](licenses/).
