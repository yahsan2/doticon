import { createIcon } from "./createIcon";

// Heart - 8x8 pixel art
export const PixelHeart = createIcon("PixelHeart", [
  "........",
  ".AA..AA.",
  "ABBAABBA",
  "ABBBBBBA",
  "ABBBBBBA",
  ".ABBBBA.",
  "..ABBA..",
  "...AA...",
], { A: "#CC0033", B: "#FF3366" });

// Star - 8x8 pixel art
export const PixelStar = createIcon("PixelStar", [
  "...AA...",
  "...AA...",
  "..ABBA..",
  "AABBBBAA",
  ".ABBBBA.",
  "..ABBA..",
  ".AB..BA.",
  ".A....A.",
], { A: "#CC9900", B: "#FFCC00" });

// House - 8x8 pixel art
export const PixelHouse = createIcon("PixelHouse", [
  "...AA...",
  "..ABBA..",
  ".ABCCBA.",
  "ABCCCCBA",
  "ADCCCCDA",
  "ADCEECDA",
  "ADCEECDA",
  "AAAAAAAA",
], { A: "#333333", B: "#CC4444", C: "#FFCC88", D: "#AA7744", E: "#5599CC" });

// Car - 8x8 pixel art
export const PixelCar = createIcon("PixelCar", [
  "........",
  "..AAAA..",
  ".ABBBBA.",
  "ABCBBCBA",
  "ADDDDDDA",
  "ADDDDDDA",
  ".AE..EA.",
  "........",
], { A: "#333333", B: "#3399FF", C: "#AADDFF", D: "#FF4444", E: "#555555" });
