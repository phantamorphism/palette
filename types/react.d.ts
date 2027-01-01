// For a page that uses React 19 or later: import type {} from "@phantamorphism/palette/react". Only types, so nothing here needs React to run.
import type { ClassAttributes, HTMLAttributes, ReactNode } from "react";
import type { UiAvatar, UiComposer, UiEvents, UiField, UiIcon, UiLog, UiMenu, UiPanel, UiSelect, UiShell, UiTabs } from "./index.js";

type On<K extends keyof UiEvents> = { [E in K as `on${E}`]?: (event: UiEvents[E]) => void };
type Of<T, Own = {}> = Omit<HTMLAttributes<T>, keyof Own> & ClassAttributes<T> & { class?: string; children?: ReactNode } & Own;

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "ui-icon": Of<UiIcon, { name: string }>;
      "ui-avatar": Of<UiAvatar, { name: string; src?: string; kind?: UiAvatar["kind"]; color?: string }>;
      "ui-field": Of<UiField, { error?: string }>;
      "ui-select": Of<UiSelect>;
      "ui-tabs": Of<UiTabs, { selected?: string; /** Does nothing since 0.2: all tabs look like that now. */ pills?: boolean } & On<"ui-select">>;
      "ui-menu": Of<UiMenu, { for?: string; align?: UiMenu["align"] } & On<"ui-open" | "ui-close">>;
      "ui-panel": Of<UiPanel, { heading?: string; for?: string; align?: UiPanel["align"]; open?: boolean; float?: boolean; flush?: boolean; "close-label"?: string } & On<"ui-open" | "ui-close">>;
      "ui-shell": Of<UiShell, { folded?: boolean; fold?: UiShell["fold"]; flush?: boolean; remember?: string } & On<"ui-fold">>;
      "ui-log": Of<UiLog, { label?: string; "end-label"?: string } & On<"ui-follow">>;
      "ui-composer": Of<UiComposer, { value?: string; busy?: boolean; disabled?: boolean; "send-label"?: string; "stop-label"?: string } & On<"ui-send" | "ui-stop">>;
    }
  }
}
