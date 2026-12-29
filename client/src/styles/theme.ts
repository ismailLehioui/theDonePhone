/**
 * Design tokens: single source of truth for colours, radii and shadows. See docs/design.md.
 * - CSS: the root layout turns every token into a :root variable (`primaryHover` → `--color-primary-hover`).
 * - JS (Ant Design theme, canvas charts): import `colors` / `radius` directly.
 */
export const colors = {
  primary: "#f08000",                      // Brand orange: badges, highlights, primary marks
  primaryHover: "#ff9a2e",                 // Accent hover
  primaryActive: "#d96a00",                // Accent pressed / darker accent
  primaryText: "#a34700",                  // Orange readable on light backgrounds (links, labels)
  primaryTextHover: "#c95f00",             // Link hover (Ant Design)
  primaryTextStrong: "#7a3500",            // Darker orange text
  primarySoft: "#ffe9d1",                  // Light orange background
  primarySofter: "#fff7ed",                // Very light orange background, row hover
  primaryLight: "#ffd2a3",                 // Light orange fill, badges
  primaryBorder: "#e5a566",                // Orange border
  text: "#171717",                         // Main text and black buttons
  textStrong: "#111111",                   // Deepest black
  textSecondary: "#4a4740",                // Secondary text
  textMuted: "#6b685f",                    // Muted text
  textSubtle: "#8a8780",                   // Hints, captions, icons
  onDark: "#ffffff",                       // Text on dark backgrounds
  surface: "#ffffff",                      // Cards, panels, inputs
  bg: "#fbf7f1",                           // Page background
  bgAlt: "#f6f0e7",                        // Alternate background, hover
  tableHeaderBg: "#fcf8f3",                // Table header (Ant Design)
  border: "#e4e0d7",                       // Default border
  borderSoft: "#ece8de",                   // Light border
  borderSubtle: "#efede6",                 // Very light border, dividers
  borderNeutral: "#d9d9d9",                // Neutral grey border (form fields)
  divider: "#eeeeee",                      // Neutral grey divider
  headerBg: "rgba(255, 255, 255, 0.97)",   // Sticky header background
  footerBg: "#f8f1e7",                     // Footer background
  success: "#2f7d4b",                      // Success
  successBorder: "#b7eb8f",                // Success border
  error: "#d6332a",                        // Error, destructive
  errorSoft: "#fff5f4",                    // Error background
  errorBorder: "#f3c2c2",                  // Error border
  warning: "#c77700",                      // Warning
  info: "#1d3557",                         // Info, dark blue accent
  danger: "#c83341",                       // Strong red (dashboard alert card)
  dangerLight: "#e95a64",                  // Light red (gradient start)
  bannerBg: "#2b2420",                     // Dark section banner background
} as const;

/** Pixels. */
export const radius = { sm: 8, md: 10, lg: 14, xl: 18, pill: 999 } as const;

export const shadows = {
  sm: "0 1px 6px rgb(0 0 0 / 10%)",
  md: "0 2px 10px rgb(0 0 0 / 12%)",
} as const;

export const focusRing = "0 0 0 3px rgb(23 23 23 / 8%)";

/** Tokens also exposed as `--color-<name>-rgb` channels, for transparencies: `rgb(var(--color-primary-rgb) / 20%)`. */
const alphaTokens = ["primary", "primaryText", "text", "surface"] as const;

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** The `:root` block injected by the root layout. */
export const tokensCss = `:root{${[
  ...Object.entries(colors).map(([name, value]) => `--color-${kebab(name)}:${value}`),
  ...alphaTokens.map((name) => `--color-${kebab(name)}-rgb:${channels(colors[name])}`),
  ...Object.entries(radius).map(([name, value]) => `--radius-${name}:${value}px`),
  ...Object.entries(shadows).map(([name, value]) => `--shadow-${name}:${value}`),
  `--focus-ring:${focusRing}`,
].join(";")}}`;
