// The agent's own mark. Ours: drawn for this, and taken from nowhere.
//
// It is the flag that carries its name where it types, grown into somebody: a speech bubble with three round corners and
// one sharp one. Its eyes are that same shape again, small. What it does shows in the eyes alone (see "The agent's mark"
// in viewer.css): idle, thinking, writing, done, asleep.
const eye = (x, y, w = 2.4, h = 3) => `<path d="M${x} ${y - h}a${w} ${w} 0 0 1 ${w} ${w}v${2 * (h - w)}a${w} ${w} 0 0 1 ${-w} ${w}h${-w}v${w - 2 * h}a${w} ${w} 0 0 1 ${w} ${-w}z"/>`;
const BODY = "M12 0a12 12 0 0 1 0 24H.600A.6.6 0 0 1 0 23.400V12A12 12 0 0 1 12 0z";
const glad = (x, y) => `M${x - 1.900} ${y + 1}q1.900-3.200 3.800 0`;
export const MARKS = {
  bubble: `<path class="body" d="${BODY}"/><g class="eyes">${eye(8.6, 11.5)}${eye(15.9, 11.5)}</g><path class="glad" d="${glad(8.6, 12)}${glad(15.9, 12)}"/><path class="shut" d="M7 12.400h3.200M14.300 12.400h3.200"/>`,
  // The other one that is worth a look: the same bubble the other way round is a letter a.
  letter: `<path class="body" d="M12 0a12 12 0 0 1 12 12v11.400a.6.6 0 0 1-.6.6H12A12 12 0 0 1 12 0z"/><g class="eyes"><path d="M11.700 7.100a4.900 4.900 0 0 0 0 9.800h4.900V12a4.900 4.900 0 0 0-4.900-4.900z"/></g>`,
  // The ones below start from what the agent does here, see "What the icon is for" in NOTES.md. What is yours is `mine`, in ink, and what is the agent's is `part`.
  // Your page with a place open in it, and a speech bubble that fits there: what you ask for ends up in the page.
  piece: `<path class="mine" d="M5.500 0H12v12h12v6.500a5.500 5.500 0 0 1-5.500 5.500H0V5.500A5.500 5.500 0 0 1 5.500 0z"/><path class="part" d="M18.700 0a5.300 5.300 0 0 1 0 10.600h-5.300V5.300A5.300 5.300 0 0 1 18.700 0z"/><path class="whole" d="M12.700 0h5.800A5.500 5.500 0 0 1 24 5.500v5.800H12.700z"/>`,
  // Your page, and among your lines one of the agent's.
  line: `<path class="mine" d="M6 0h12.500A5.500 5.500 0 0 1 24 5.500v13a5.500 5.500 0 0 1-5.500 5.500H0V6a6 6 0 0 1 6-6z"/><path class="text" d="M5.400 5.200h13.200M5.400 18.800h13.200"/><g class="part"><rect class="run" x="4" y="8.600" width="11" height="6.800" rx="3.400"/><path d="M4 12h3.400v3.400H4z"/></g>`,
};
/** The mark as markup. `state` is idle, thinking, writing, done or asleep. */
export const ai = (state = "idle", mark = "bubble") => `<svg class="ai" viewBox="0 0 24 24" aria-hidden="true" data-mark="${mark}" data-state="${state}">${MARKS[mark]}</svg>`;
