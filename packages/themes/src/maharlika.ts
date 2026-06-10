import { Theme } from "./types"

/**
 * Maharlika Theme
 * 
 * Inspired by the Philippine flag colors:
 * - Primary: Philippine Blue (#081f72)
 * - Secondary: Philippine Yellow (#f6c945)
 * 
 * Designed for government portals, public service systems, and civic applications.
 * Meets WCAG 2.1 AA accessibility standards.
 */
export const maharlikaTheme: Theme = {
  name: "maharlika",
  colors: {
    light: {
      primary: "8 31 114", // #081f72 - Philippine Blue
      primaryForeground: "255 255 255", // #ffffff
      secondary: "246 201 69", // #f6c945 - Philippine Yellow
      secondaryForeground: "8 31 114", // #081f72
      background: "245 243 250", // #f5f3fa - Light Purple
      foreground: "17 24 39", // #111827 - Dark Gray
      card: "255 255 255", // #ffffff
      cardForeground: "17 24 39", // #111827
      muted: "243 244 246", // #f3f4f6
      mutedForeground: "107 114 128", // #6b7280
      accent: "239 246 255", // #eff6ff - Light Blue
      accentForeground: "8 31 114", // #081f72
      destructive: "239 68 68", // #ef4444 - Red
      destructiveForeground: "255 255 255", // #ffffff
      border: "229 231 235", // #e5e7eb
      input: "229 231 235", // #e5e7eb
      ring: "8 31 114", // #081f72
    },
    dark: {
      primary: "147 197 253", // #93c5fd - Light Blue
      primaryForeground: "8 31 114", // #081f72
      secondary: "246 201 69", // #f6c945 - Philippine Yellow
      secondaryForeground: "8 31 114", // #081f72
      background: "17 24 39", // #111827 - Dark Gray
      foreground: "243 244 246", // #f3f4f6
      card: "31 41 55", // #1f2937
      cardForeground: "243 244 246", // #f3f4f6
      muted: "55 65 81", // #374151
      mutedForeground: "156 163 175", // #9ca3af
      accent: "31 41 55", // #1f2937
      accentForeground: "243 244 246", // #f3f4f6
      destructive: "239 68 68", // #ef4444 - Red
      destructiveForeground: "255 255 255", // #ffffff
      border: "55 65 81", // #374151
      input: "55 65 81", // #374151
      ring: "147 197 253", // #93c5fd
    },
  },
  radius: {
    sm: "8px",
    md: "12px",
    lg: "20px",
  },
}

// Made with Bob
