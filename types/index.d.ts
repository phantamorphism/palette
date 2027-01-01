// Written by hand, and tried by test/types.ts.

/** What h() takes as a child. null, undefined and false leave nothing. */
export type Child = Node | string | number | null | undefined | false | readonly Child[];
/** Attributes by their names in HTML, listeners as on and the event's name, tokens and styles as an object. */
export type Props = { [name: string]: unknown; style?: string | Record<string, string>; class?: string | null };
/** Makes an element. Text always goes in as text, never as markup. */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props?: Props | null, ...children: Child[]): HTMLElementTagNameMap[K];
export function h(tag: string, props?: Props | null, ...children: Child[]): HTMLElement;

/** The library's styles inside a shadow root of yours. */
export function useStyles(root: ShadowRoot): void;
/** The same color for a name each time and in every project, as "var(--ui-who-3)". */
export function colorOf(name: string): string;

/** An icon as an element. A button with only an icon needs an aria-label. */
export function icon(name: string): UiIcon;
export function iconNames(): string[];
/** Adds icons, or replaces some: paths on 24 by 24, drawn as lines. */
export function defineIcons(icons: Record<string, string>): void;

export interface Question {
  title: string;
  text?: string;
  /** More, under the text: fields, a list of what will happen. */
  body?: Child;
  yes?: string | null;
  no?: string | null;
  /** It can't be taken back. The button is red, and the keyboard starts on the other one. */
  danger?: boolean;
  className?: string;
}
/** With run, the dialog stays until that is done and shows what it throws. Gives what run gave, true if that was nothing, or false. */
export function ask<T>(question: Question & { run(data: FormData): T | Promise<T> }): Promise<T | true | false>;
/** Asks, and gives true for yes and false for anything else. */
export function ask(question: Question): Promise<boolean>;

export interface ToastOptions {
  tone?: "bad";
  action?: { label: string; run(): void };
  /** In milliseconds. Infinity: until it is closed. */
  time?: number;
}
/** Says that something is done. Gives a function that takes it away. */
export function toast(text: string, options?: ToastOptions): () => void;

export interface FindRow {
  name: string;
  /** The name of an icon. */
  icon?: string;
  /** More about it, at the end of the row. */
  note?: string;
  /** The key that does the same. Only shown. */
  keys?: string;
  run?(): void;
}
/** A field and the rows that match it. Gives the row that was chosen, after its run, or null. A string among the rows is a label over the ones after it. */
export function find<T extends FindRow>(options: {
  /** What the empty field says, and its name. */
  hint: string;
  list(typed: string): readonly (T | string)[] | Promise<readonly (T | string)[]>;
  /** The rows after the ones that are there, asked for when the end comes near. None: that was all. Without it, list gives everything. */
  more?(typed: string, rows: readonly T[]): readonly (T | string)[] | Promise<readonly (T | string)[]>;
  icon?: string;
  /** What it says when nothing matches. */
  empty?: string;
}): Promise<T | null>;

export interface UiIcon extends HTMLElement { name: string }
export interface UiAvatar extends HTMLElement { name: string; src: string; kind: "person" | "agent" | "app"; /** Any CSS color, best a --ui-who token. Empty: one that goes with the name. */ color: string }
export interface UiField extends HTMLElement {
  readonly control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
  /** What is wrong. Empty: nothing. */
  error: string;
}
/** Around a select. Each option can say more in data-ui-note. */
export interface UiSelect extends HTMLElement {
  readonly control: HTMLSelectElement | null;
  readonly open: boolean;
  show(): void;
  close(): void;
}
export interface UiTabs extends HTMLElement { /** The value of the button that is chosen. */ selected: string }
export interface UiMenu extends HTMLElement {
  /** The id of its button. */
  for: string;
  align: "start" | "end";
  button: HTMLButtonElement | null;
  readonly open: boolean;
  show(): void;
  close(): void;
}
export interface UiPanel extends HTMLElement {
  /** The id of a button. Then it is small, and opens from that. */
  for: string;
  align: "start" | "end";
  button: HTMLButtonElement | null;
  heading: string;
  open: boolean;
  /** Over the corner of the page, and not beside it. */
  float: boolean;
  /** Its content has the whole room and scrolls by itself. */
  flush: boolean;
  show(): void;
  close(): void;
  toggle(): void;
}
export interface UiShell extends HTMLElement {
  folded: boolean;
  /** What is left of a folded side: nothing, a strip of icons, or an edge that brings it out over the main part for as long as somebody is there. */
  fold: "away" | "strip" | "peek";
  /** The main part runs up to the edges, for a drawing or a page in a frame. */
  flush: boolean;
  /** A name under which this browser keeps whether the side is folded. */
  remember: string;
  /** Whether the main part has moved, and a bar over it gets its line. It follows what scrolls in the main part. For what scrolls in a frame, set it. */
  scrolled: boolean;
  /** Whether there is only room for one part at a time. */
  readonly narrow: boolean;
  toggle(): void;
}
export interface UiLog extends HTMLElement { label: string; readonly follows: boolean; toEnd(): void }
export interface UiComposer extends HTMLElement {
  value: string;
  busy: boolean;
  disabled: boolean;
  readonly input: HTMLTextAreaElement | null;
  send(): void;
}

/** What the elements say. All of them bubble. */
export interface UiEvents {
  /** ui-tabs */
  "ui-select": CustomEvent<{ value: string }>;
  /** ui-menu and ui-panel */
  "ui-open": CustomEvent<undefined>;
  "ui-close": CustomEvent<undefined>;
  /** ui-shell */
  "ui-fold": CustomEvent<{ folded: boolean }>;
  /** ui-log */
  "ui-follow": CustomEvent<{ follows: boolean }>;
  /** ui-composer. preventDefault() keeps the text. */
  "ui-send": CustomEvent<{ text: string }>;
  "ui-stop": CustomEvent<undefined>;
}
declare global {
  interface HTMLElementTagNameMap {
    "ui-icon": UiIcon; "ui-avatar": UiAvatar; "ui-field": UiField; "ui-select": UiSelect; "ui-tabs": UiTabs; "ui-menu": UiMenu;
    "ui-panel": UiPanel; "ui-shell": UiShell; "ui-log": UiLog; "ui-composer": UiComposer;
  }
  interface HTMLElementEventMap extends UiEvents {}
}
