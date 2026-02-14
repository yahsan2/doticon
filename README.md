# dotown

CSS-only pixel art React components inspired by the dotown rough-dot style. No image files -- every icon is rendered purely with CSS `box-shadow`.

## Features

- Zero image dependencies -- all icons are drawn with CSS only
- 20 pixel art icon components included
- Customizable size and color via props
- Tree-shakeable (ESM named exports + `sideEffects: false`)
- Full TypeScript support with bundled type definitions
- Ships both CJS and ESM formats
- SSR compatible

## Installation

```bash
npm install dotown
```

**Peer dependency:** React 18 or later is required.

```bash
npm install react
```

## Quick Start

```tsx
import { PixelCat, PixelHeart } from "dotown";

function App() {
  return (
    <div>
      <PixelCat />
      <PixelHeart color="red" size={64} />
    </div>
  );
}
```

Each component renders a `<span>` element with inline `box-shadow` styles -- no images, no SVGs, no external assets.

## Icons

20 icons are available across four categories:

### Animals

| Component | Description |
|-----------|-------------|
| `PixelCat` | Cat |
| `PixelDog` | Dog |
| `PixelRabbit` | Rabbit |
| `PixelBear` | Bear |
| `PixelBird` | Bird |
| `PixelFish` | Fish |

### Food

| Component | Description |
|-----------|-------------|
| `PixelOnigiri` | Onigiri (rice ball) |
| `PixelSushi` | Sushi |
| `PixelRamen` | Ramen |
| `PixelBread` | Bread |
| `PixelApple` | Apple |

### Nature

| Component | Description |
|-----------|-------------|
| `PixelTree` | Tree |
| `PixelFlower` | Flower |
| `PixelSun` | Sun |
| `PixelCloud` | Cloud |
| `PixelMountain` | Mountain |

### Misc

| Component | Description |
|-----------|-------------|
| `PixelHeart` | Heart |
| `PixelStar` | Star |
| `PixelHouse` | House |
| `PixelCar` | Car |

## Props

All icon components accept the following props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `number` | `32` | Icon size in pixels (8--128) |
| `color` | `string` | Icon default | Override the primary color with any CSS color value |
| `className` | `string` | `undefined` | Additional CSS class name |
| `style` | `React.CSSProperties` | `undefined` | Additional inline styles |

### Examples

```tsx
// Default size and color
<PixelCat />

// Custom size
<PixelDog size={64} />

// Custom color
<PixelHeart color="#ff6b6b" />

// With className and style
<PixelStar className="my-icon" style={{ margin: "8px" }} />
```

## Advanced Usage

### Base Component

The `PixelIcon` base component is exported for advanced use cases where you need to pass pixel grid data directly:

```tsx
import { PixelIcon } from "dotown";
```

### Creating Custom Icons

Use the `createIcon` factory function to define your own pixel art icons:

```tsx
import { createIcon } from "dotown";

const PixelSmile = createIcon("PixelSmile", [
  "  ##  ",
  " #  # ",
  "#    #",
  "# ## #",
  "#    #",
  " #  # ",
  "  ##  ",
], {
  "#": "#000000",
});
```

### Tree Shaking

The library is designed for optimal tree shaking. Import only the icons you need:

```tsx
// Only PixelCat code is included in your bundle
import { PixelCat } from "dotown";
```

## TypeScript

Full type definitions are included. All exported types are available:

```tsx
import type { PixelIconProps, PixelData, PixelColor, Palette } from "dotown";
```

## License

[MIT](./LICENSE)
