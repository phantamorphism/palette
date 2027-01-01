// The drawings. Lines on 16 by 16, all equally thick at every size, with round ends.
//
// What makes them ours is one sharp corner: whatever holds something has three round corners and one sharp one, at the
// bottom left, where the agent's own mark has its tail. Nothing else about them is special, on purpose: each is the
// drawing that people already know for that thing. One drawing has one meaning, and one meaning has one drawing.
//
// Redrawn from Phosphor Icons 2, MIT, Copyright (c) 2023 Phosphor Icons, see licenses/phosphor-icons.txt.
const line = (...d) => d.map((x) => `<path d="${x}"/>`).join("");
const sharp = (d) => `<path class="sharp" d="${d}"/>`;
const box = (x, y, w, h, r) => sharp(`M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${r - w}v${r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`);
const dot = (x, y, r = 0.95) => `<circle class="solid" cx="${x}" cy="${y}" r="${r}"/>`;
const solid = (d) => `<path class="solid" d="${d}"/>`;
const FILE = sharp("M9 1.750H6a3 3 0 0 0-3 3v9.500h7a3 3 0 0 0 3-3v-5.500z") + line("M9 1.750v2.750a1.250 1.250 0 0 0 1.250 1.250H13");
const FOLDER = sharp("M1.750 13.250V5.250a2.500 2.500 0 0 1 2.500-2.500h1.100a2 2 0 0 1 1.420.59l.91.91h4.070a2.500 2.500 0 0 1 2.500 2.500v4a2.500 2.500 0 0 1-2.500 2.500z");
const PLUS = "M8 2.750v10.500M2.750 8h10.500";

export const ICONS = {
  panel: box(1.75, 2.75, 12.5, 10.5, 3.25) + line("M6.250 2.750v10.500"),
  search: line("M7 2.250a4.750 4.750 0 1 0 0 9.500 4.750 4.750 0 0 0 0-9.500z", "M10.400 10.400 13.750 13.750"),
  plus: line(PLUS),
  create: FILE + line("M8 7.750v4M6 9.750h4"),
  // Kinds of documents
  html: FILE + line("M5.750 8.750h4.500M5.750 11.250h2.500"),
  sheet: box(1.75, 2.75, 12.5, 10.5, 3) + line("M1.750 6.250h12.500M1.750 9.750h12.500M6 6.250v7"),
  slides: line("M1.500 2.250h13") + sharp("M2.750 2.250v8.500h8a2.500 2.500 0 0 0 2.500-2.500v-6") + line("M8 10.750v1.500M5.250 14.250 8 12.250l2.750 2"),
  diagram: box(1.25, 6.1, 3.8, 3.8, 1.3) + box(10.95, 1.85, 3.8, 3.8, 1.3) + box(10.95, 10.35, 3.8, 3.8, 1.3) + line("M5.050 8h2.800M10.950 3.750h-1.200a1.900 1.900 0 0 0-1.900 1.900v4.700a1.900 1.900 0 0 0 1.900 1.900h1.200"),
  app: box(1.9, 1.9, 5.2, 5.2, 1.9) + box(8.9, 1.9, 5.2, 5.2, 1.9) + box(1.9, 8.9, 5.2, 5.2, 1.9) + box(8.9, 8.9, 5.2, 5.2, 1.9),
  // Time
  history: line("M2.250 3.250v3h3", "M2.500 6.250a5.800 5.800 0 1 1 .9 5.250", "M8 5v3.250l2.500 1.500"),
  undo: line("M5.250 3 2.250 6l3 3", "M2.250 6h8a3.500 3.500 0 0 1 0 7H5"),
  // Going somewhere
  more: dot(3, 8, 1.15) + dot(8, 8, 1.15) + dot(13, 8, 1.15),
  open: `<path class="solid round" d="M3.500 5.500h9L8 10.750z"/>`,
  right: line("M6 3.500 10.500 8 6 12.500"),
  back: line("M10 3.500 5.500 8l4.500 4.500"),
  present: sharp("M4 13.250V4a1.500 1.500 0 0 1 2.270-1.290l6.300 3.800a1.500 1.500 0 0 1 .06 2.540z"),
  // Versions
  branch: line("M4.750 5.750v4.500M11.500 5.750v.5a2 2 0 0 1-2 2H4.750") + `<circle cx="4.750" cy="4" r="1.750"/><circle cx="4.750" cy="12" r="1.750"/><circle cx="11.500" cy="4" r="1.750"/>`,
  compare: FILE + line("M8 6.900v3.200M6.400 8.500h3.200M6.400 11.900h3.200"),
  // Doing something
  send: line("M8 13V3M3.750 7.250 8 3l4.250 4.250"),
  stop: solid("M5 3h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"),
  close: line("M3.750 3.750l8.500 8.500M12.250 3.750l-8.500 8.500"),
  remove: line("M2.250 4.250h11.500M5.750 4.250v-1a1.500 1.500 0 0 1 1.500-1.500h1.500a1.500 1.500 0 0 1 1.500 1.500v1") + sharp("M3.500 4.250v10h6.500a2.500 2.500 0 0 0 2.500-2.500v-7.500") + line("M6.600 7.250v4M9.400 7.250v4"),
  check: line("M2.750 8.750 6.250 12.250 13.250 4.250"),
  pencil: sharp("M2.500 13.500v-2.700a1.500 1.500 0 0 1 .44-1.060L9.900 2.780a1.500 1.500 0 0 1 2.120 0l1.200 1.200a1.500 1.500 0 0 1 0 2.120l-6.960 6.960a1.500 1.500 0 0 1-1.060.44z") + line("M8.250 4.500 11.500 7.750"),
  quote: sharp("M6.750 8.750H1.750V5.500a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2z") + line("M6.750 8.750c0 1.900-1.100 3.200-2.900 3.700") + sharp("M14.250 8.750h-5V5.500a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2z") + line("M14.250 8.750c0 1.900-1.100 3.200-2.900 3.700"),
  // Places
  folder: FOLDER,
  newfolder: FOLDER + line("M8 6.750v4M6 8.750h4"),
  nofolder: FOLDER + line("M6 8.750h4"),
  blank: FILE,
  // How it looks, and states
  sun: `<circle cx="8" cy="8" r="2.750"/>` + line("M8 1.250v1.250M8 13.500v1.250M1.250 8H2.500M13.500 8h1.250M3.230 3.230l.88.88M11.890 11.890l.88.88M12.770 3.230l-.88.88M4.110 11.890l-.88.88"),
  moon: line("M13.750 9.400A6 6 0 1 1 6.600 2.250a4.900 4.900 0 0 0 7.150 7.150z"),
  device: box(1.75, 2.25, 12.5, 9, 3) + line("M8 11.250V14M5.250 14h5.500"),
  offline: line("M1.500 6.700a9.400 9.400 0 0 1 9-2.750M4 9.500a5.800 5.800 0 0 1 4.700-1.700", "M11.250 7.250l3 3M14.250 7.250l-3 3") + dot(7.5, 12.4, 1.1),
  loading: line("M8 2.250A5.750 5.750 0 1 0 13.750 8"),
};
