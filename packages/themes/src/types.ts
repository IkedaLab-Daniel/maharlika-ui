/**
 * Theme color configuration
 * Colors are defined as RGB values (space-separated) for use with Tailwind's opacity modifier syntax
 * Example: "8 31 114" can be used as "rgb(8 31 114 / <alpha-value>)"
 */
export interface ThemeColors {
  primary: string
  primaryForeground: string
  secondary: string
  secondaryForeground: string
  background: string
  foreground: string
  card: string
  cardForeground: string
  muted: string
  mutedForeground: string
  accent: string
  accentForeground: string
  destructive: string
  destructiveForeground: string
  border: string
  input: string
  ring: string
}

/**
 * Border radius configuration
 */
export interface ThemeRadius {
  sm: string
  md: string
  lg: string
}

/**
 * Complete theme configuration
 */
export interface Theme {
  name: string
  colors: {
    light: ThemeColors
    dark: ThemeColors
  }
  radius: ThemeRadius
}

/**
 * CSS variables for theme colors
 */
export type ThemeCSSVars = Record<string, string>

// Made with Bob
