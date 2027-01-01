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
};
/** The mark as markup. `state` is idle, thinking, writing, done or asleep. */
export const ai = (state = "idle", mark = "bubble") => `<svg class="ai" viewBox="0 0 24 24" aria-hidden="true" data-mark="${mark}" data-state="${state}">${MARKS[mark]}</svg>`;
