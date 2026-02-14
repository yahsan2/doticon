import type { Palette, PixelIconProps } from "../types";
import { PixelIcon } from "../components/PixelIcon";

export function createIcon(
  displayName: string,
  grid: string[],
  palette: Palette,
) {
  const Icon = (props: PixelIconProps) => (
    <PixelIcon grid={grid} palette={palette} {...props} />
  );
  Icon.displayName = displayName;
  return Icon;
}
