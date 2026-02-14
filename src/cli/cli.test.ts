import { describe, it, expect } from "vitest";
import {
  iconRegistry,
  iconNames,
  categories,
  getIconsByCategory,
  getIconsGroupedByCategory,
} from "./iconData";
import type { IconCategory, IconEntry } from "./iconData";
import { hexToRgb, renderIconToTerminal } from "./render";

// ---------------------------------------------------------------------------
// iconData.ts
// ---------------------------------------------------------------------------

describe("iconData", () => {
  it("registers exactly 20 icons", () => {
    expect(iconNames).toHaveLength(20);
    expect(Object.keys(iconRegistry)).toHaveLength(20);
  });

  Object.entries(iconRegistry).forEach(([name, entry]) => {
    it(`${name} has grid (string[]) and palette (Record<string, string>)`, () => {
      expect(Array.isArray(entry.grid)).toBe(true);
      expect(entry.grid.length).toBeGreaterThan(0);
      entry.grid.forEach((row) => {
        expect(typeof row).toBe("string");
      });

      expect(typeof entry.palette).toBe("object");
      expect(entry.palette).not.toBeNull();
      Object.entries(entry.palette).forEach(([key, value]) => {
        expect(typeof key).toBe("string");
        expect(typeof value).toBe("string");
      });
    });
  });

  it("assigns correct category counts (animals: 6, food: 5, nature: 5, misc: 4)", () => {
    const counts: Record<string, number> = {};
    for (const entry of Object.values(iconRegistry)) {
      counts[entry.category] = (counts[entry.category] ?? 0) + 1;
    }
    expect(counts["animals"]).toBe(6);
    expect(counts["food"]).toBe(5);
    expect(counts["nature"]).toBe(5);
    expect(counts["misc"]).toBe(4);
  });

  describe("getIconsByCategory", () => {
    it("returns correct number of icons per category", () => {
      expect(getIconsByCategory("animals")).toHaveLength(6);
      expect(getIconsByCategory("food")).toHaveLength(5);
      expect(getIconsByCategory("nature")).toHaveLength(5);
      expect(getIconsByCategory("misc")).toHaveLength(4);
    });

    it("returns [name, IconEntry] tuples", () => {
      const animals = getIconsByCategory("animals");
      animals.forEach(([name, entry]) => {
        expect(typeof name).toBe("string");
        expect(entry.category).toBe("animals");
        expect(Array.isArray(entry.grid)).toBe(true);
        expect(typeof entry.palette).toBe("object");
      });
    });

    it("returns only icons belonging to the requested category", () => {
      for (const cat of categories) {
        const entries = getIconsByCategory(cat);
        entries.forEach(([, entry]) => {
          expect(entry.category).toBe(cat);
        });
      }
    });
  });

  describe("getIconsGroupedByCategory", () => {
    it("returns a record with all four categories as keys", () => {
      const grouped = getIconsGroupedByCategory();
      expect(Object.keys(grouped).sort()).toEqual(
        ["animals", "food", "misc", "nature"],
      );
    });

    it("contains the correct number of icons in each category", () => {
      const grouped = getIconsGroupedByCategory();
      expect(grouped["animals"]).toHaveLength(6);
      expect(grouped["food"]).toHaveLength(5);
      expect(grouped["nature"]).toHaveLength(5);
      expect(grouped["misc"]).toHaveLength(4);
    });

    it("total icons across all categories equals 20", () => {
      const grouped = getIconsGroupedByCategory();
      const total = Object.values(grouped).reduce(
        (sum, entries) => sum + entries.length,
        0,
      );
      expect(total).toBe(20);
    });
  });
});

// ---------------------------------------------------------------------------
// render.ts
// ---------------------------------------------------------------------------

describe("render", () => {
  describe("hexToRgb", () => {
    it("converts 6-digit HEX with # prefix", () => {
      expect(hexToRgb("#FF9933")).toEqual({ r: 255, g: 153, b: 51 });
    });

    it("converts 6-digit HEX without # prefix", () => {
      expect(hexToRgb("FF9933")).toEqual({ r: 255, g: 153, b: 51 });
    });

    it("converts 3-digit HEX with # prefix", () => {
      // #F93 -> #FF9933
      expect(hexToRgb("#F93")).toEqual({ r: 255, g: 153, b: 51 });
    });

    it("converts 3-digit HEX without # prefix", () => {
      expect(hexToRgb("F93")).toEqual({ r: 255, g: 153, b: 51 });
    });

    it("converts #000000 to { r: 0, g: 0, b: 0 }", () => {
      expect(hexToRgb("#000000")).toEqual({ r: 0, g: 0, b: 0 });
    });

    it("converts #FFFFFF to { r: 255, g: 255, b: 255 }", () => {
      expect(hexToRgb("#FFFFFF")).toEqual({ r: 255, g: 255, b: 255 });
    });

    it("throws on invalid HEX length", () => {
      expect(() => hexToRgb("#FFFFF")).toThrow("Invalid HEX color");
      expect(() => hexToRgb("#FF")).toThrow("Invalid HEX color");
      expect(() => hexToRgb("")).toThrow("Invalid HEX color");
    });

    it("throws on non-hex characters", () => {
      expect(() => hexToRgb("#GGGGGG")).toThrow("Invalid HEX color");
      expect(() => hexToRgb("#ZZZ")).toThrow("Invalid HEX color");
    });
  });

  describe("renderIconToTerminal", () => {
    it("returns output containing ANSI escape codes", () => {
      const grid = ["AB", "BA"];
      const palette = { A: "#FF0000", B: "#00FF00" };
      const output = renderIconToTerminal(grid, palette);

      // ANSI 24-bit background color
      expect(output).toContain("\x1b[48;2;");
      // Reset code
      expect(output).toContain("\x1b[0m");
    });

    it("skips transparent pixels (.) without ANSI color codes", () => {
      const grid = ["A."];
      const palette = { A: "#FF0000" };
      const output = renderIconToTerminal(grid, palette);

      // The "A" pixel should produce a color code
      expect(output).toContain("\x1b[48;2;255;0;0m  ");
      // After the colored pixel + transparent pixel, there should be a reset
      // The transparent pixel just adds two spaces with no color escape
      // Split out the colored part vs the rest
      const parts = output.split("\x1b[48;2;255;0;0m  ");
      // The second part should start with two plain spaces (transparent), then reset
      expect(parts[1]).toBe("  \x1b[0m");
    });

    it("returns empty string for empty grid", () => {
      const output = renderIconToTerminal([], {});
      expect(output).toBe("");
    });

    it("renders each row separated by newline", () => {
      const grid = ["A", "A"];
      const palette = { A: "#FF0000" };
      const output = renderIconToTerminal(grid, palette);
      const lines = output.split("\n");
      expect(lines).toHaveLength(2);
    });

    it("renders correct RGB values in ANSI codes", () => {
      const grid = ["A"];
      const palette = { A: "#33AA55" };
      const output = renderIconToTerminal(grid, palette);
      // #33AA55 -> r=51, g=170, b=85
      expect(output).toContain("\x1b[48;2;51;170;85m");
    });
  });
});
