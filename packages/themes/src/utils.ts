import { Theme, ThemeCSSVars } from "./types"

/**
 * Convert theme colors to CSS variables
 * 
 * @param theme - Theme configuration
 * @param mode - Color mode (light or dark)
 * @returns CSS variables object
 * 
 * @example
 * ```ts
 * const cssVars = themeToCSSVars(maharlikaTheme, "light")
 * // {
 * //   "--primary": "8 31 114",
 * //   "--primary-foreground": "255 255 255",
 * //   ...
 * // }
 * ```
 */
export function themeToCSSVars(theme: Theme, mode: "light" | "dark"): ThemeCSSVars {
  const colors = theme.colors[mode]
  const vars: ThemeCSSVars = {}

  // Convert color names to CSS variable format
  Object.entries(colors).forEach(([key, value]) => {
    // Convert camelCase to kebab-case
    const cssKey = key.replace(/([A-Z])/g, "-$1").toLowerCase()
    vars[`--${cssKey}`] = value
  })

  // Add radius variables
  Object.entries(theme.radius).forEach(([key, value]) => {
    vars[`--radius-${key}`] = value
  })

  return vars
}

/**
 * Generate CSS string from theme
 * 
 * @param theme - Theme configuration
 * @param mode - Color mode (light or dark)
 * @returns CSS string
 * 
 * @example
 * ```ts
 * const css = themeToCSSString(maharlikaTheme, "light")
 * // ":root {
 * //   --primary: 8 31 114;
 * //   --primary-foreground: 255 255 255;
 * //   ...
 * // }"
 * ```
 */
export function themeToCSSString(theme: Theme, mode: "light" | "dark"): string {
  const vars = themeToCSSVars(theme, mode)
  const selector = mode === "dark" ? ".dark" : ":root"

  const cssVars = Object.entries(vars)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join("\n")

  return `${selector} {\n${cssVars}\n}`
}

/**
 * Generate Tailwind CSS theme configuration
 * 
 * @param theme - Theme configuration
 * @returns Tailwind theme config object
 * 
 * @example
 * ```ts
 * const tailwindConfig = themeToTailwindConfig(maharlikaTheme)
 * // Use in tailwind.config.js:
 * // module.exports = {
 * //   theme: {
 * //     extend: tailwindConfig
 * //   }
 * // }
 * ```
 */
export function themeToTailwindConfig(theme: Theme) {
  return {
    colors: {
      border: "hsl(var(--border))",
      input: "hsl(var(--input))",
      ring: "hsl(var(--ring))",
      background: "hsl(var(--background))",
      foreground: "hsl(var(--foreground))",
      primary: {
        DEFAULT: "hsl(var(--primary))",
        foreground: "hsl(var(--primary-foreground))",
      },
      secondary: {
        DEFAULT: "hsl(var(--secondary))",
        foreground: "hsl(var(--secondary-foreground))",
      },
      destructive: {
        DEFAULT: "hsl(var(--destructive))",
        foreground: "hsl(var(--destructive-foreground))",
      },
      muted: {
        DEFAULT: "hsl(var(--muted))",
        foreground: "hsl(var(--muted-foreground))",
      },
      accent: {
        DEFAULT: "hsl(var(--accent))",
        foreground: "hsl(var(--accent-foreground))",
      },
      card: {
        DEFAULT: "hsl(var(--card))",
        foreground: "hsl(var(--card-foreground))",
      },
    },
    borderRadius: {
      lg: "var(--radius-lg)",
      md: "var(--radius-md)",
      sm: "var(--radius-sm)",
    },
  }
}

// Made with Bob
