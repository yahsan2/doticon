import type { Palette } from "../types";

/**
 * Convert a HEX color string (e.g. "#FF9933" or "#F93") to RGB values.
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  // Remove leading '#' if present
  const h = hex.replace(/^#/, "");

  let r: number;
  let g: number;
  let b: number;

  if (h.length === 3) {
    // Short form: #RGB -> #RRGGBB
    r = parseInt(h[0] + h[0], 16);
    g = parseInt(h[1] + h[1], 16);
    b = parseInt(h[2] + h[2], 16);
  } else if (h.length === 6) {
    r = parseInt(h.slice(0, 2), 16);
    g = parseInt(h.slice(2, 4), 16);
    b = parseInt(h.slice(4, 6), 16);
  } else {
    throw new Error(`Invalid HEX color: ${hex}`);
  }

  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    throw new Error(`Invalid HEX color: ${hex}`);
  }

  return { r, g, b };
}

/**
 * Render a pixel art icon to an ANSI terminal string.
 *
 * Each pixel is drawn using ANSI 24-bit background color (`\x1b[48;2;R;G;Bm`)
 * followed by two spaces (`  `) to form a square pixel.
 * Transparent pixels ("." or " ") output two spaces with no color.
 * Each line ends with a reset code (`\x1b[0m`).
 * Lines are joined with newline characters.
 */
export function renderIconToTerminal(
  grid: string[],
  palette: Palette,
): string {
  const lines: string[] = [];

  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    let line = "";

    for (let x = 0; x < row.length; x++) {
      const char = row[x];

      // Transparent pixel
      if (char === "." || char === " ") {
        line += "  ";
        continue;
      }

      const color = palette[char];
      if (!color) {
        // Unknown palette key — treat as transparent
        line += "  ";
        continue;
      }

      const { r, g, b } = hexToRgb(color);
      line += `\x1b[48;2;${r};${g};${b}m  `;
    }

    // Reset at end of line
    line += "\x1b[0m";
    lines.push(line);
  }

  return lines.join("\n");
}
