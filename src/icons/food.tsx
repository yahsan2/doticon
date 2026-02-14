import { createIcon } from "./createIcon";

// Onigiri - 8x8 pixel art
export const PixelOnigiri = createIcon("PixelOnigiri", [
  "...AA...",
  "..ABBA..",
  ".ABBBBA.",
  ".ABBBBA.",
  "ABBBBBBA",
  "ABCCCBA.",
  "ABCCCBA.",
  ".AAAAAA.",
], { A: "#333333", B: "#FFFFFF", C: "#1A5C1A" });

// Sushi - 8x8 pixel art
export const PixelSushi = createIcon("PixelSushi", [
  "........",
  ".AAAAAA.",
  "ABBBBBBA",
  "ABBBBBBA",
  "ACCCCCCA",
  "ACCCCCCA",
  ".AAAAAA.",
  "........",
], { A: "#333333", B: "#FF6644", C: "#FFFFFF" });

// Ramen - 8x8 pixel art
export const PixelRamen = createIcon("PixelRamen", [
  "A......A",
  ".AAAAAA.",
  "ABBBBBBA",
  "ABCBCBBA",
  "ABBBBBBA",
  "ADDDDDA.",
  ".AAAAAA.",
  "...AA...",
], { A: "#333333", B: "#FFDD44", C: "#FFFFFF", D: "#FF9933" });

// Bread - 8x8 pixel art
export const PixelBread = createIcon("PixelBread", [
  "..AAAA..",
  ".ABBBBA.",
  "ABBBBBBA",
  "ABBBBBBA",
  "ABBBBBBA",
  "ACCCCCA.",
  ".AAAAAA.",
  "........",
], { A: "#996633", B: "#FFCC66", C: "#CC9944" });

// Apple - 8x8 pixel art
export const PixelApple = createIcon("PixelApple", [
  "...AB...",
  "..ABBA..",
  ".ACCCCA.",
  "ACCCCCA.",
  "ACCCCCA.",
  "ACCCCCA.",
  ".ACCCCA.",
  "..AAAA..",
], { A: "#CC0000", B: "#339933", C: "#FF3333" });
