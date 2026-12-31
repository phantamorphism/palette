// The documents on the page. The market ones are the examples that Artifacts brings along (scripts/examples.mjs there),
// and "Integrate Artifacts" is from its README. Who changed what, and when, is made up here so that there is a history.

/** A change makes a new state from the one before it. Texts are HTML with only strong, em, code and a in it. */
const edit = (state, { set = {}, after = {}, drop = [] }) => {
  const out = [];
  for (const b of state) {
    if (!drop.includes(b.id)) out.push(set[b.id] === undefined ? b : { ...b, t: set[b.id] });
    for (const n of after[b.id] ?? []) out.push(n);
  }
  return out;
};
const b = (id, k, t) => ({ id, k, t });
const claude = { who: "Claude", kind: "agent", for: "you" };
const person = (who) => ({ who, kind: "person" });

/** Each step: who, what, minutes ago, the parts it touched, and what it did. */
const told = (first, steps) => {
  let state = first.state;
  const all = [{ ...first, ids: [] }];
  for (const { change, ...s } of steps) { state = typeof change === "function" ? change(structuredClone(state)) : edit(state, change); all.push({ ids: [], ...s, state }); }
  return all;
};
const DAY = 1440;

const plan = told({
  ...claude, what: "Created it", ago: 3 * DAY + 220, state: [
    b("title", "h1", "Saturday market plan"),
    b("lead", "p", "We open a stall at the harbour market in March. The permit is still with the city."),
    b("h-sell", "h2", "What we sell"),
    b("sell", "p", "Last year half the table was slow stock. This time we bring less of it."),
    b("th", "th", ["Item", "Bring", "Price"]),
    b("r1", "tr", ["Sourdough", "60", "$7"]), b("r2", "tr", ["Seed crackers", "80 bags", "$5"]), b("r3", "tr", ["Lemon tart", "40", "$4"]), b("r4", "tr", ["Rye rolls", "50", "$3"]),
    b("h-risk", "h2", "What could spoil the day"),
    b("rain", "li", "<strong>Rain:</strong> the tent is small."),
    b("power", "li", "<strong>No power:</strong> the coffee machine needs 2 kW, so we need our own generator."),
    b("h-morning", "h2", "The morning"),
    b("m1", "oi", "Load the van"), b("m2", "oi", "Set up, coffee on first"), b("m3", "oi", "Open"),
  ],
}, [
  { ...person("Sam"), what: "The permit is in", ago: 2 * DAY + 90, ids: ["lead"], change: { set: { lead: "We open a stall at the harbour market on 6 March. The permit is in. The one open decision is who brings the generator." } } },
  { ...claude, what: "Cut the table to what sold out", ago: DAY + 310, ids: ["h-sell", "sell", "r4"], change: { set: { "h-sell": "We sell four things, not nine", sell: "Last year half the table was slow stock. This time we bring only what sold out before noon: sourdough, seed crackers, lemon tart and coffee." }, drop: ["r4"] } },
  { ...person("Noor"), what: "Added “Change”", ago: DAY + 42, ids: ["change"], change: { after: { power: [b("change", "li", "<strong>Change:</strong> bring $200 in small notes, the card reader has no signal by the wall.")] } } },
  { ...claude, what: "Put times on the morning", ago: 190, ids: ["m1", "m2", "m3"], change: { set: { m1: "05:30 load the van", m2: "06:45 set up, coffee on first", m3: "08:00 open" } } },
  { ...person("Noor"), what: "Said more about rain", ago: 14, ids: ["rain"], change: { set: { rain: "<strong>Rain:</strong> the tent holds two people and the table, nothing else." } } },
]);

const code = (s) => s.trim().replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const guide = [
  b("title", "h1", "Integrate Artifacts"),
  b("lead", "p", "Artifacts is complete in itself and knows nothing about what is around it. Five things connect it to anything else: a pass, a frame, tools, types and a chat. This page goes through them in the order you meet them."),
  b("five", "h2", "Five things connect it"),
  b("f1", "li", "<strong>A pass</strong> says who somebody is. You sign it with a shared secret. There are no accounts here."),
  b("f2", "li", "<strong>A frame</strong> shows a document in any web page."),
  b("f3", "li", "<strong>Tools</strong> let agents work, over MCP, over HTTP or from code."),
  b("f4", "li", "<strong>A type</strong> adds a kind of document."),
  b("f5", "li", "<strong>A chat</strong> beside the document, with a plugin that decides what answers."),
  b("run", "h2", "Give it a place to run"),
  b("run1", "p", "Inside a Worker that you have, add this to your code. It runs on <code>workerd</code>, on your machine or on Cloudflare, with one Durable Object per document."),
  b("run2", "pre", code(`import { serveArtifacts } from "artifacts/worker";
export { Artifact, ArtifactIndex } from "artifacts/worker";

const documents = serveArtifacts({ path: "/artifacts" });
// in your fetch handler, before your own routes:
if (url.pathname.startsWith("/artifacts/")) return documents.fetch(request, env);`)),
  b("run3", "p", "Either way it needs one secret, <code>ARTIFACTS_SECRET</code>, of 32 characters or more. On your machine it goes in <code>.dev.vars</code>."),
  b("who", "h2", "Say who people are"),
  b("who1", "p", "On your server, where you know who is signed in, make a pass for them. The page around the document hands it over."),
  b("who2", "pre", code(`import { Artifacts } from "artifacts/client";

const artifacts = new Artifacts({
  url: "http://localhost:8787/artifacts",
  secret: env.ARTIFACTS_SECRET,
});

// GET /artifact-pass
return new Response(await artifacts.passFor({ id: user.id, name: user.name }));`)),
  b("show", "h2", "Show documents"),
  b("show1", "p", "With <code>document</code> it shows that one and no list. Leave it out and it shows everything that person has access to, in its folders, with a search. The element needs a height, or set <code>fit: true</code>."),
  b("show2", "pre", code(`import { embedArtifact } from "artifacts/embed";

embedArtifact(element, {
  url: "/artifacts",
  document: "launch-plan",
  pass: () => fetch("/artifact-pass").then((r) => r.text()),
});`)),
  b("agents", "h2", "Let agents in"),
  b("agents1", "p", "Your own agent, working for a user, has that user's access and never more. Claude Code, Codex or anything else that speaks MCP gets an address and a header."),
  b("agents2", "pre", code(`const agent = artifacts.as({
  agent: "writer", name: "Writer",
  for: { id: user.id, name: user.name }, session: runId,
});
const tools = await agent.tools();
const result = await agent.call(toolUse.name, toolUse.input, toolUse.id);`)),
  b("type", "h2", "Add a document type"),
  b("type1", "p", "A command comes down to a few operations on a tree of nodes: insert, set, add, rename, move, remove. That is why your type has history, drafts, merging, live viewers and protection against stale edits without a line about them."),
  b("th", "th", ["Part", "What it is for"]),
  b("t1", "tr", ["<code>schema</code>", "What may be in a document, and which attributes"]),
  b("t2", "tr", ["<code>commands</code>", "What can be done to it. Agents get each as a tool"]),
  b("t3", "tr", ["<code>view</code>", "How it looks, as HTML that you have escaped"]),
  b("t4", "tr", ["<code>queries</code>", "Questions that reading doesn't answer"]),
  b("t5", "tr", ["<code>guide</code>", "What an agent reads before it makes one"]),
  b("trust", "h3", "Your type is trusted, its documents are not"),
  b("trust1", "p", "It runs in your server like the rest of your code. What is in a document can come from anybody who may edit it, so escape it in <code>view</code>. The frame around it would still stop a script that gets through."),
  b("trust2", "p", "An error in your code refuses the call, writes nothing and goes to the server's log."),
];

const slides = [
  { id: "s1", layout: "title", h: "One stall, one morning, a third of our week", p: "Why we go back to the harbour market in March" },
  { id: "s2", layout: "columns", h: "Four products carry the stall", cols: [["Sold out by noon", ["Sourdough", "Seed crackers", "Lemon tart", "Coffee"]], ["Came home again", ["Rye rolls", "Granola", "Jam"]]], notes: "The five we drop took half the table and brought in a tenth of the money." },
  { id: "s3", layout: "table", h: "A morning pays for itself by nine", rows: [["Stall", "$85"], ["Generator", "$60"], ["Two people, five hours", "$190"]] },
  { id: "s4", layout: "quote", h: "Coffee first. The rest sells itself to the queue.", p: "What we learned last year" },
];

const budget = {
  cols: [["Item"], ["Bring"], ["Price", "$"], ["Cost each", "$"], ["Sell-through", "%"], ["Profit", "$"]],
  rows: [
    ["Sourdough", 60, 7, 2.1, 1, "=B1*E1*C1-B1*D1"], ["Seed crackers", 80, 5, 1.3, .9, "=B2*E2*C2-B2*D2"], ["Lemon tart", 40, 4, 1.6, .85, "=B3*E3*C3-B3*D3"], ["Coffee", 150, 3.5, .6, .8, "=B4*E4*C4-B4*D4"],
    ["Stall fee", "", "", "", "", -85], ["Generator", "", "", "", "", -60], ["What is left", "", "", "", "", "=SUM(F1:F6)"],
  ],
};

const flow = {
  nodes: {
    order: { text: "Customer orders", kind: "round", across: [90, 150], down: [128, 50] }, stock: { text: "In stock?", kind: "diamond", color: "yellow", across: [300, 90], down: [204, 160] },
    db: { text: "Orders", kind: "cylinder", color: "blue", across: [300, 232], down: [60, 160] }, bake: { text: "Add to tonight's bake", across: [480, 164], down: [88, 270] },
    pack: { text: "Pack", across: [712, 90], down: [204, 380] }, pickup: { text: "Ready for pickup", kind: "round", color: "green", across: [880, 90], down: [204, 480] },
  },
  edges: [["order", "stock"], ["order", "db", "", "dashed"], ["stock", "pack", "yes"], ["stock", "bake", "no"], ["bake", "pack", "next morning"], ["pack", "pickup"]],
};

const tasks = [
  { id: "k1", title: "Borrow the generator", who: "Sam", done: false }, { id: "k2", title: "Print price cards", who: "Noor", done: true },
  { id: "k3", title: "Test the card reader by the wall", who: "Sam", done: false }, { id: "k4", title: "Order 60 paper bags", who: "Lee", done: false },
];

const shorter = told({ ...person("You"), what: "Made this draft", ago: 170, state: plan.at(-2).state }, [
  { ...claude, what: "Shortened the start", ago: 165, ids: ["lead", "sell"], change: { set: { lead: "We open at the harbour market on 6 March. Still open: who brings the generator.", sell: "We bring only what sold out before noon last year: sourdough, seed crackers, lemon tart and coffee." } } },
  { ...claude, what: "Added what to do if it rains", ago: 160, ids: ["rain", "rain2"], change: { set: { rain: "<strong>Rain:</strong> the tent keeps the table dry, not the queue." }, after: { rain: [b("rain2", "li", "<strong>Storm:</strong> the harbour closes the market by 06:00, so call before you load.")] } } },
]);

export const TYPES = {
  html: { label: "Document", icon: "html", about: "Headings, text, lists and tables, for anything people read" },
  slides: { label: "Slides", icon: "slides", about: "A deck to present, one slide at a time" },
  sheet: { label: "Spreadsheet", icon: "sheet", about: "Rows, columns and formulas" },
  diagram: { label: "Diagram", icon: "diagram", about: "Boxes and arrows, arranged for you" },
  app: { label: "App", icon: "app", about: "A small page of its own, with data that everybody shares" },
};

export const DOCUMENTS = [
  { name: "market-plan", type: "html", title: "Saturday market plan", folder: "Saturday market", history: plan, drafts: { "shorter-plan": { base: plan.at(-2).state, history: shorter } }, here: [person("Noor")],
    asks: [
      { say: "Move the opening to 13 March", set: { lead: (t) => t.replace("6 March", "13 March") }, what: "Moved the opening to 13 March", reply: "The opening is on 13 March now. The permit names 6 March, so check with the city." },
      { say: "Put lemon tart at $5", set: { r3: ["Lemon tart", "40", "$5"] }, what: "Put lemon tart at $5", reply: "Lemon tart is $5 in the plan. The budget still has it at $4." },
      { say: "Add when we pack up", after: { m3: [b("m4", "oi", "13:00 pack up, count the change")] }, what: "Added when to pack up", reply: "I put it at 13:00. Change it if the market closes at another time." },
    ] },
  { name: "market-tasks", type: "app", title: "Market day tasks", folder: "Saturday market", here: [],
    history: told({ ...claude, what: "Created it", ago: 2 * DAY + 30, state: tasks.map((t) => ({ ...t, done: false })) }, [{ ...person("Noor"), what: "Used the app: ticked off Print price cards", ago: 66, ids: ["k2"], change: () => tasks }]),
    asks: [{ say: "Give the generator to Lee", state: (s) => { s[0].who = "Lee"; return s; }, ids: ["k1"], what: "Gave the generator to Lee", reply: "Lee has the generator now." }] },
  { name: "market-budget", type: "sheet", title: "Market budget", folder: "Saturday market", here: [person("Sam")],
    history: told({ ...claude, what: "Created it", ago: 2 * DAY + 12, state: { ...budget, rows: budget.rows.map((r, i) => (i === 3 ? ["Coffee", 120, 3, .6, .8, r[5]] : r)) } }, [{ ...person("Sam"), what: "Changed Coffee to 150 at $3.50", ago: 5 * 60, ids: ["B4", "C4"], change: () => budget }]),
    asks: [{ say: "What if coffee costs $4?", state: (s) => { s.rows[3][2] = 4; return s; }, ids: ["C4"], what: "Put coffee at $4", reply: "That leaves $867 instead of $807. Undo puts it back." }] },
  { name: "market-pitch", type: "slides", title: "Why the Saturday market", folder: "Saturday market", here: [],
    history: told({ ...claude, what: "Created it", ago: 4 * DAY, state: slides }, []),
    asks: [{ say: "Make the first title shorter", state: (s) => { s[0].h = "One stall is a third of our week"; return s; }, ids: ["s1"], what: "Shortened the first title", reply: "It fits on two lines now." }] },
  { name: "order-flow", type: "diagram", title: "How an order moves", folder: "Saturday market/How we work", here: [],
    history: told({ ...claude, what: "Created it", ago: 6 * DAY, state: flow }, []),
    asks: [{ say: "Say that packing includes the label", state: (s) => { s.nodes.pack.text = "Pack and label"; return s; }, ids: ["pack"], what: "Renamed a step", reply: "The step is called “Pack and label” now." }] },
  { name: "integrate", type: "html", title: "Integrate Artifacts", folder: "Guides", here: [],
    history: told({ ...claude, what: "Created it", ago: 9 * DAY, state: guide.filter((x) => !x.id.startsWith("trust")) }, [{ ...claude, what: "Said what is trusted and what isn't", ago: 5 * DAY, ids: ["trust", "trust1", "trust2"], change: () => guide }]),
    asks: [{ say: "Shorten the first paragraph", set: { lead: "Five things connect Artifacts to anything else: a pass, a frame, tools, types and a chat. Here they are in the order you meet them." }, what: "Shortened the first paragraph", reply: "It went from three sentences to two." }] },
  { name: "sandbox-check", type: "app", title: "Sandbox check", folder: "", here: [], plain: "In Artifacts this document tries to get out of its frame, and every line should say that it was blocked. This page draws its documents without that frame, so there is nothing to check here.",
    history: told({ who: "Examples", kind: "agent", what: "Created it", ago: 11 * DAY, state: [] }, []), asks: [] },
];
