/** Swatch metadata for the temporary design-system preview only. */
export interface Swatch {
  name: string;
  token: string;
  hex: string;
  role: string;
  /** Tailwind background class (must be a static string for the compiler). */
  bg: string;
}

export const brandSwatches: readonly Swatch[] = [
  {
    name: "Midnight Navy",
    token: "--color-navy",
    hex: "#091B33",
    role: "Primary text, primary surfaces",
    bg: "bg-navy",
  },
  {
    name: "Obsidian",
    token: "--color-obsidian",
    hex: "#06070B",
    role: "Deepest surfaces, footer",
    bg: "bg-obsidian",
  },
  {
    name: "Antique Gold",
    token: "--color-gold",
    hex: "#A18A50",
    role: "Accents, large emphasis, gold on dark",
    bg: "bg-gold",
  },
  {
    name: "Porcelain",
    token: "--color-porcelain",
    hex: "#EEF1F6",
    role: "Panels, quiet fills",
    bg: "bg-porcelain",
  },
  {
    name: "Pearl",
    token: "--color-pearl",
    hex: "#F8F9FD",
    role: "Alternate light sections",
    bg: "bg-pearl",
  },
  {
    name: "Slate",
    token: "--color-slate",
    hex: "#68717E",
    role: "Secondary text",
    bg: "bg-slate",
  },
  {
    name: "Silver",
    token: "--color-silver",
    hex: "#D8DDE5",
    role: "Hairlines, borders",
    bg: "bg-silver",
  },
  {
    name: "White",
    token: "--color-white",
    hex: "#FFFFFF",
    role: "Default surface",
    bg: "bg-white",
  },
];

export const supportSwatches: readonly Swatch[] = [
  {
    name: "Gold Deep",
    token: "--color-gold-deep",
    hex: "#7A6638",
    role: "Small gold text on light (5.5:1)",
    bg: "bg-gold-deep",
  },
  {
    name: "Slate Deep",
    token: "--color-slate-deep",
    hex: "#5B6470",
    role: "Muted text on porcelain (5.3:1)",
    bg: "bg-slate-deep",
  },
  {
    name: "Text on Dark",
    token: "--color-text-on-dark",
    hex: "#B5BEC9",
    role: "Body copy on navy (9.2:1)",
    bg: "bg-text-on-dark",
  },
  {
    name: "Border Dark",
    token: "--color-border-dark",
    hex: "rgba(255,255,255,0.10)",
    role: "Hairlines on dark",
    bg: "bg-navy",
  },
];
