import { createIcon } from "./createIcon";

// Tree - 8x8 pixel art
export const PixelTree = createIcon("PixelTree", [
  "...AA...",
  "..ABBA..",
  ".ABBBBA.",
  "ABBBBBBA",
  ".ABBBBA.",
  "ABBBBBBA",
  "...CC...",
  "...CC...",
], { A: "#006600", B: "#33AA33", C: "#885522" });

// Flower - 8x8 pixel art
export const PixelFlower = createIcon("PixelFlower", [
  "........",
  "..ABBA..",
  ".ABCCBA.",
  ".BCDDCB.",
  ".ABCCBA.",
  "..ABBA..",
  "...EE...",
  "...EE...",
], { A: "#FF66AA", B: "#FF99CC", C: "#FFCC00", D: "#FFE033", E: "#33AA33" });

// Sun - 8x8 pixel art
export const PixelSun = createIcon("PixelSun", [
  "A..AA..A",
  "..ABBA..",
  ".ABBBBA.",
  "ABBBBBBA",
  "ABBBBBBA",
  ".ABBBBA.",
  "..ABBA..",
  "A..AA..A",
], { A: "#FF9900", B: "#FFCC00" });

// Cloud - 8x8 pixel art
export const PixelCloud = createIcon("PixelCloud", [
  "........",
  "..AAA...",
  ".ABBBA..",
  "AABBBAA.",
  "ABBBBBBA",
  "ABBBBBBA",
  ".AAAAAA.",
  "........",
], { A: "#AACCDD", B: "#FFFFFF" });

// Mountain - 8x8 pixel art
export const PixelMountain = createIcon("PixelMountain", [
  "........",
  "...AA...",
  "..ABBA..",
  "..ABBA..",
  ".ACBBCA.",
  ".ACBBCA.",
  "ACCBBCCA",
  "AAAAAAAA",
], { A: "#558844", B: "#887766", C: "#77AA55" });
