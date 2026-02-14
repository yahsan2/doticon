import { useMemo } from "react";
import type { Palette, PixelIconProps } from "../types";
import { generateBoxShadow, getGridSize } from "../utils/pixel";

interface PixelIconInternalProps extends PixelIconProps {
  grid: string[];
  palette: Palette;
}

export function PixelIcon({
  grid,
  palette,
  size = 32,
  color,
  className,
  style,
}: PixelIconInternalProps) {
  const { cols, rows } = getGridSize(grid);
  const scale = Math.max(1, Math.floor(size / Math.max(cols, rows)));

  const boxShadow = useMemo(
    () => generateBoxShadow(grid, palette, scale, color),
    [grid, palette, scale, color],
  );

  const totalWidth = cols * scale;
  const totalHeight = rows * scale;

  return (
    <span
      className={className}
      style={{
        display: "inline-block",
        width: totalWidth + scale,
        height: totalHeight + scale,
        overflow: "hidden",
        ...style,
      }}
      role="img"
    >
      <span
        style={{
          display: "block",
          width: scale,
          height: scale,
          boxShadow,
        }}
      />
    </span>
  );
}
