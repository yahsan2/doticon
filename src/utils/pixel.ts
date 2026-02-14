import type { Palette } from "../types";

/**
 * Generate CSS box-shadow string from a pixel grid.
 * Each character in the grid maps to a color via the palette.
 * "." or " " = transparent (skipped).
 */
export function generateBoxShadow(
  grid: string[],
  palette: Palette,
  scale: number,
  colorOverride?: string,
): string {
  const shadows: string[] = [];
  const primaryKey = Object.keys(palette)[0];

  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      const char = row[x];
      if (char === "." || char === " ") continue;

      let color = palette[char];
      if (!color) continue;

      if (colorOverride && char === primaryKey) {
        color = colorOverride;
      }

      const px = (x + 1) * scale;
      const py = (y + 1) * scale;
      shadows.push(`${px}px ${py}px 0 ${color}`);
    }
  }

  return shadows.join(",");
}

/** Get the grid dimensions */
export function getGridSize(grid: string[]): { cols: number; rows: number } {
  const rows = grid.length;
  const cols = Math.max(...grid.map((r) => r.length));
  return { cols, rows };
}
