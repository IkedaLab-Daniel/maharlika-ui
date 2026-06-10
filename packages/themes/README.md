# @maharlika-ui/themes

Theme configurations for Maharlika UI components.

## Installation

```bash
pnpm add @maharlika-ui/themes
```

## Usage

### Using the Maharlika Theme

```typescript
import { maharlikaTheme, themeToCSSString } from "@maharlika-ui/themes"

// Generate CSS for light mode
const lightCSS = themeToCSSString(maharlikaTheme, "light")

// Generate CSS for dark mode
const darkCSS = themeToCSSString(maharlikaTheme, "dark")
```

### Tailwind CSS Integration

```typescript
import { maharlikaTheme, themeToTailwindConfig } from "@maharlika-ui/themes"

// tailwind.config.js
export default {
  theme: {
    extend: themeToTailwindConfig(maharlikaTheme),
  },
}
```

### CSS Variables

```typescript
import { maharlikaTheme, themeToCSSVars } from "@maharlika-ui/themes"

const cssVars = themeToCSSVars(maharlikaTheme, "light")
// {
//   "--primary": "8 31 114",
//   "--primary-foreground": "255 255 255",
//   ...
// }
```

## Maharlika Theme

The default Maharlika theme is inspired by the Philippine flag colors:

- **Primary**: Philippine Blue (#081f72)
- **Secondary**: Philippine Yellow (#f6c945)

Designed specifically for:
- Government portals
- Public service systems
- Recruitment portals
- Universities and colleges
- Citizen-facing applications

### Color Palette

#### Light Mode
- Primary: `#081f72` (Philippine Blue)
- Secondary: `#f6c945` (Philippine Yellow)
- Background: `#f5f3fa` (Light Purple)

#### Dark Mode
- Primary: `#93c5fd` (Light Blue)
- Secondary: `#f6c945` (Philippine Yellow)
- Background: `#111827` (Dark Gray)

### Accessibility

All color combinations meet WCAG 2.1 AA standards for contrast ratios.

## API Reference

See [documentation](https://maharlika-ui.dev/docs/theming) for full API reference.

## License

MIT