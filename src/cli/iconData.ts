/**
 * Icon data registry for CLI usage.
 * React-independent module that exports all icon grid/palette data.
 */
import type { Palette } from "../types";

/** Category identifier for grouping icons */
export type IconCategory = "animals" | "food" | "nature" | "misc";

/** Single icon entry with grid, palette, and category */
export interface IconEntry {
  grid: string[];
  palette: Palette;
  category: IconCategory;
}

/** Registry type: icon name -> icon data */
export type IconRegistry = Record<string, IconEntry>;

// ---------------------------------------------------------------------------
// Animals
// ---------------------------------------------------------------------------

const cat: IconEntry = {
  grid: [
    ".AA..AA.",
    "AABBAA..",
    "ABBBBA..",
    "ABCBCBA.",
    "ABBBBBA.",
    "ABABBBA.",
    ".AAAAAA.",
    "..A..A..",
  ],
  palette: { A: "#333333", B: "#FF9933", C: "#FFFFFF" },
  category: "animals",
};

const dog: IconEntry = {
  grid: [
    "..AAAA..",
    ".ABBBBA.",
    "AABBBBAA",
    "ABCBBCBA",
    "ABBBBBBA",
    ".ABDBA..",
    "..ABBA..",
    "..A..A..",
  ],
  palette: { A: "#333333", B: "#CC8844", C: "#FFFFFF", D: "#FF6666" },
  category: "animals",
};

const rabbit: IconEntry = {
  grid: [
    "..A..A..",
    ".AB..BA.",
    ".AB..BA.",
    ".AABBAA.",
    "AACAACAA",
    "AAABBAAA",
    ".AAAAAA.",
    "..A..A..",
  ],
  palette: { A: "#FFFFFF", B: "#FFCCCC", C: "#333333" },
  category: "animals",
};

const bear: IconEntry = {
  grid: [
    "AA....AA",
    "ABA..ABA",
    ".AAAAAA.",
    ".ACAACA.",
    ".AADDAA.",
    ".AABBAA.",
    "..AAAA..",
    "..A..A..",
  ],
  palette: { A: "#8B5E3C", B: "#333333", C: "#333333", D: "#DDAA77" },
  category: "animals",
};

const bird: IconEntry = {
  grid: [
    "...AA...",
    "..ABBA..",
    ".ABCBA..",
    "AABBBA..",
    ".AABBA..",
    "..ABBA..",
    "..A..A..",
    ".AA..AA.",
  ],
  palette: { A: "#2299DD", B: "#55CCFF", C: "#333333" },
  category: "animals",
};

const fish: IconEntry = {
  grid: [
    "........",
    "..AAAA..",
    ".ABBBBA.",
    "AABCBBAA",
    "AABBBBA.",
    ".ABBBBA.",
    "..AAAA..",
    "........",
  ],
  palette: { A: "#FF6644", B: "#FF9966", C: "#333333" },
  category: "animals",
};

// ---------------------------------------------------------------------------
// Food
// ---------------------------------------------------------------------------

const onigiri: IconEntry = {
  grid: [
    "...AA...",
    "..ABBA..",
    ".ABBBBA.",
    ".ABBBBA.",
    "ABBBBBBA",
    "ABCCCBA.",
    "ABCCCBA.",
    ".AAAAAA.",
  ],
  palette: { A: "#333333", B: "#FFFFFF", C: "#1A5C1A" },
  category: "food",
};

const sushi: IconEntry = {
  grid: [
    "........",
    ".AAAAAA.",
    "ABBBBBBA",
    "ABBBBBBA",
    "ACCCCCCA",
    "ACCCCCCA",
    ".AAAAAA.",
    "........",
  ],
  palette: { A: "#333333", B: "#FF6644", C: "#FFFFFF" },
  category: "food",
};

const ramen: IconEntry = {
  grid: [
    "A......A",
    ".AAAAAA.",
    "ABBBBBBA",
    "ABCBCBBA",
    "ABBBBBBA",
    "ADDDDDA.",
    ".AAAAAA.",
    "...AA...",
  ],
  palette: { A: "#333333", B: "#FFDD44", C: "#FFFFFF", D: "#FF9933" },
  category: "food",
};

const bread: IconEntry = {
  grid: [
    "..AAAA..",
    ".ABBBBA.",
    "ABBBBBBA",
    "ABBBBBBA",
    "ABBBBBBA",
    "ACCCCCA.",
    ".AAAAAA.",
    "........",
  ],
  palette: { A: "#996633", B: "#FFCC66", C: "#CC9944" },
  category: "food",
};

const apple: IconEntry = {
  grid: [
    "...AB...",
    "..ABBA..",
    ".ACCCCA.",
    "ACCCCCA.",
    "ACCCCCA.",
    "ACCCCCA.",
    ".ACCCCA.",
    "..AAAA..",
  ],
  palette: { A: "#CC0000", B: "#339933", C: "#FF3333" },
  category: "food",
};

// ---------------------------------------------------------------------------
// Nature
// ---------------------------------------------------------------------------

const tree: IconEntry = {
  grid: [
    "...AA...",
    "..ABBA..",
    ".ABBBBA.",
    "ABBBBBBA",
    ".ABBBBA.",
    "ABBBBBBA",
    "...CC...",
    "...CC...",
  ],
  palette: { A: "#006600", B: "#33AA33", C: "#885522" },
  category: "nature",
};

const flower: IconEntry = {
  grid: [
    "........",
    "..ABBA..",
    ".ABCCBA.",
    ".BCDDCB.",
    ".ABCCBA.",
    "..ABBA..",
    "...EE...",
    "...EE...",
  ],
  palette: { A: "#FF66AA", B: "#FF99CC", C: "#FFCC00", D: "#FFE033", E: "#33AA33" },
  category: "nature",
};

const sun: IconEntry = {
  grid: [
    "A..AA..A",
    "..ABBA..",
    ".ABBBBA.",
    "ABBBBBBA",
    "ABBBBBBA",
    ".ABBBBA.",
    "..ABBA..",
    "A..AA..A",
  ],
  palette: { A: "#FF9900", B: "#FFCC00" },
  category: "nature",
};

const cloud: IconEntry = {
  grid: [
    "........",
    "..AAA...",
    ".ABBBA..",
    "AABBBAA.",
    "ABBBBBBA",
    "ABBBBBBA",
    ".AAAAAA.",
    "........",
  ],
  palette: { A: "#AACCDD", B: "#FFFFFF" },
  category: "nature",
};

const mountain: IconEntry = {
  grid: [
    "........",
    "...AA...",
    "..ABBA..",
    "..ABBA..",
    ".ACBBCA.",
    ".ACBBCA.",
    "ACCBBCCA",
    "AAAAAAAA",
  ],
  palette: { A: "#558844", B: "#887766", C: "#77AA55" },
  category: "nature",
};

// ---------------------------------------------------------------------------
// Misc
// ---------------------------------------------------------------------------

const heart: IconEntry = {
  grid: [
    "........",
    ".AA..AA.",
    "ABBAABBA",
    "ABBBBBBA",
    "ABBBBBBA",
    ".ABBBBA.",
    "..ABBA..",
    "...AA...",
  ],
  palette: { A: "#CC0033", B: "#FF3366" },
  category: "misc",
};

const star: IconEntry = {
  grid: [
    "...AA...",
    "...AA...",
    "..ABBA..",
    "AABBBBAA",
    ".ABBBBA.",
    "..ABBA..",
    ".AB..BA.",
    ".A....A.",
  ],
  palette: { A: "#CC9900", B: "#FFCC00" },
  category: "misc",
};

const house: IconEntry = {
  grid: [
    "...AA...",
    "..ABBA..",
    ".ABCCBA.",
    "ABCCCCBA",
    "ADCCCCDA",
    "ADCEECDA",
    "ADCEECDA",
    "AAAAAAAA",
  ],
  palette: { A: "#333333", B: "#CC4444", C: "#FFCC88", D: "#AA7744", E: "#5599CC" },
  category: "misc",
};

const car: IconEntry = {
  grid: [
    "........",
    "..AAAA..",
    ".ABBBBA.",
    "ABCBBCBA",
    "ADDDDDDA",
    "ADDDDDDA",
    ".AE..EA.",
    "........",
  ],
  palette: { A: "#333333", B: "#3399FF", C: "#AADDFF", D: "#FF4444", E: "#555555" },
  category: "misc",
};

// ---------------------------------------------------------------------------
// Exported registry
// ---------------------------------------------------------------------------

/**
 * All available icon data keyed by lowercase name (Pixel prefix removed).
 * Example: PixelCat -> "cat"
 */
export const iconRegistry: IconRegistry = {
  cat,
  dog,
  rabbit,
  bear,
  bird,
  fish,
  onigiri,
  sushi,
  ramen,
  bread,
  apple,
  tree,
  flower,
  sun,
  cloud,
  mountain,
  heart,
  star,
  house,
  car,
};

/** All valid icon names */
export const iconNames = Object.keys(iconRegistry) as string[];

/** All available categories */
export const categories: IconCategory[] = ["animals", "food", "nature", "misc"];

/**
 * Get icons filtered by category.
 * Returns entries as [name, IconEntry][] tuples.
 */
export function getIconsByCategory(category: IconCategory): [string, IconEntry][] {
  return Object.entries(iconRegistry).filter(
    ([, entry]) => entry.category === category,
  );
}

/**
 * Get all icons grouped by category.
 * Returns a map of category -> [name, IconEntry][] tuples.
 */
export function getIconsGroupedByCategory(): Record<IconCategory, [string, IconEntry][]> {
  const grouped = {} as Record<IconCategory, [string, IconEntry][]>;
  for (const cat of categories) {
    grouped[cat] = getIconsByCategory(cat);
  }
  return grouped;
}
