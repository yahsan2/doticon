import type { CSSProperties } from "react";

/** A single pixel color. Empty string or 0 = transparent. */
export type PixelColor = string | 0;

/** 2D grid of pixel colors. Each row is an array of colors. */
export type PixelData = PixelColor[][];

/** Color palette map: key (single char) -> CSS color string */
export type Palette = Record<string, string>;

/** Props shared by all pixel icon components */
export interface PixelIconProps {
  /** Icon size in pixels (default: 32) */
  size?: number;
  /** Override the primary color */
  color?: string;
  /** Additional CSS class name */
  className?: string;
  /** Additional inline styles */
  style?: CSSProperties;
}
