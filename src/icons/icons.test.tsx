import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  PixelCat, PixelDog, PixelRabbit, PixelBear, PixelBird, PixelFish,
} from "./animals";
import {
  PixelOnigiri, PixelSushi, PixelRamen, PixelBread, PixelApple,
} from "./food";
import {
  PixelTree, PixelFlower, PixelSun, PixelCloud, PixelMountain,
} from "./nature";
import {
  PixelHeart, PixelStar, PixelHouse, PixelCar,
} from "./misc";

const allIcons = {
  PixelCat, PixelDog, PixelRabbit, PixelBear, PixelBird, PixelFish,
  PixelOnigiri, PixelSushi, PixelRamen, PixelBread, PixelApple,
  PixelTree, PixelFlower, PixelSun, PixelCloud, PixelMountain,
  PixelHeart, PixelStar, PixelHouse, PixelCar,
};

describe("Icon components", () => {
  it("exports 20 icon components", () => {
    expect(Object.keys(allIcons)).toHaveLength(20);
  });

  Object.entries(allIcons).forEach(([name, Icon]) => {
    it(`${name} renders without error`, () => {
      const html = renderToStaticMarkup(createElement(Icon));
      expect(html).toContain("box-shadow");
      expect(html).toContain("<span");
    });

    it(`${name} accepts size prop`, () => {
      const html = renderToStaticMarkup(createElement(Icon, { size: 64 }));
      expect(html).toContain("box-shadow");
    });

    it(`${name} accepts color prop`, () => {
      const html = renderToStaticMarkup(createElement(Icon, { color: "#FF0000" }));
      expect(html).toContain("#FF0000");
    });
  });
});
