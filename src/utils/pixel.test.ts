import { describe, it, expect } from "vitest";
import { generateBoxShadow, getGridSize } from "./pixel";

describe("generateBoxShadow", () => {
  it("generates correct box-shadow for a simple grid", () => {
    const grid = ["AB", "BA"];
    const palette = { A: "#FF0000", B: "#00FF00" };
    const result = generateBoxShadow(grid, palette, 1);

    expect(result).toContain("1px 1px 0 #FF0000");
    expect(result).toContain("2px 1px 0 #00FF00");
    expect(result).toContain("1px 2px 0 #00FF00");
    expect(result).toContain("2px 2px 0 #FF0000");
  });

  it("skips transparent pixels (dots)", () => {
    const grid = ["A.", ".A"];
    const palette = { A: "#FF0000" };
    const result = generateBoxShadow(grid, palette, 1);
    const shadows = result.split(",");

    expect(shadows).toHaveLength(2);
  });

  it("applies scale correctly", () => {
    const grid = ["A"];
    const palette = { A: "#FF0000" };
    const result = generateBoxShadow(grid, palette, 4);

    expect(result).toBe("4px 4px 0 #FF0000");
  });

  it("applies color override to primary color", () => {
    const grid = ["AB"];
    const palette = { A: "#FF0000", B: "#00FF00" };
    const result = generateBoxShadow(grid, palette, 1, "#0000FF");

    expect(result).toContain("1px 1px 0 #0000FF");
    expect(result).toContain("2px 1px 0 #00FF00");
  });
});

describe("getGridSize", () => {
  it("returns correct dimensions", () => {
    const grid = ["ABCD", "ABCD", "ABCD"];
    const { cols, rows } = getGridSize(grid);

    expect(cols).toBe(4);
    expect(rows).toBe(3);
  });

  it("handles varying row lengths", () => {
    const grid = ["AB", "ABCD"];
    const { cols, rows } = getGridSize(grid);

    expect(cols).toBe(4);
    expect(rows).toBe(2);
  });
});
