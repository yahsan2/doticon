import { createIcon } from "./createIcon";

// Cat - 8x8 pixel art
export const PixelCat = createIcon("PixelCat", [
  ".AA..AA.",
  "AABBAA..",
  "ABBBBA..",
  "ABCBCBA.",
  "ABBBBBA.",
  "ABABBBA.",
  ".AAAAAA.",
  "..A..A..",
], { A: "#333333", B: "#FF9933", C: "#FFFFFF" });

// Dog - 8x8 pixel art
export const PixelDog = createIcon("PixelDog", [
  "..AAAA..",
  ".ABBBBA.",
  "AABBBBAA",
  "ABCBBCBA",
  "ABBBBBBA",
  ".ABDBA..",
  "..ABBA..",
  "..A..A..",
], { A: "#333333", B: "#CC8844", C: "#FFFFFF", D: "#FF6666" });

// Rabbit - 8x8 pixel art
export const PixelRabbit = createIcon("PixelRabbit", [
  "..A..A..",
  ".AB..BA.",
  ".AB..BA.",
  ".AABBAA.",
  "AACAACAA",
  "AAABBAAA",
  ".AAAAAA.",
  "..A..A..",
], { A: "#FFFFFF", B: "#FFCCCC", C: "#333333" });

// Bear - 8x8 pixel art
export const PixelBear = createIcon("PixelBear", [
  "AA....AA",
  "ABA..ABA",
  ".AAAAAA.",
  ".ACAACA.",
  ".AADDAA.",
  ".AABBAA.",
  "..AAAA..",
  "..A..A..",
], { A: "#8B5E3C", B: "#333333", C: "#333333", D: "#DDAA77" });

// Bird - 8x8 pixel art
export const PixelBird = createIcon("PixelBird", [
  "...AA...",
  "..ABBA..",
  ".ABCBA..",
  "AABBBA..",
  ".AABBA..",
  "..ABBA..",
  "..A..A..",
  ".AA..AA.",
], { A: "#2299DD", B: "#55CCFF", C: "#333333" });

// Fish - 8x8 pixel art
export const PixelFish = createIcon("PixelFish", [
  "........",
  "..AAAA..",
  ".ABBBBA.",
  "AABCBBAA",
  "AABBBBA.",
  ".ABBBBA.",
  "..AAAA..",
  "........",
], { A: "#FF6644", B: "#FF9966", C: "#333333" });
