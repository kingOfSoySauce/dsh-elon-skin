/**
 * The only static visual values that differ from the Liang skin.
 *
 * Keep this small: host selectors and token names stay in skin.css so a new
 * character skin can reuse the same surface contract and only replace this
 * configuration.
 */
export const SKIN_THEME = {
  accentRgb: [196, 54, 42] as const,
  accent: "#c4362a",
  accentHighlight: "#ff8a78",
} as const;

const CSS_REPLACEMENTS = [
  ["__SKIN_ACCENT__", SKIN_THEME.accent],
  ["__SKIN_ACCENT_HIGHLIGHT__", SKIN_THEME.accentHighlight],
] as const;

export function resolveSkinStyles(template: string): string {
  return CSS_REPLACEMENTS.reduce(
    (result, [placeholder, value]) => result.replaceAll(placeholder, value),
    template,
  );
}
