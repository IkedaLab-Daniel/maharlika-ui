import { z } from "zod"

/**
 * Registry file schema
 * Represents a single file in a component
 */
export const registryFileSchema = z.object({
  path: z.string().describe("Source path of the file in the registry"),
  content: z.string().describe("File content"),
  type: z.enum(["ui", "lib", "hook"]).describe("Type of file"),
  target: z.string().optional().describe("Target path in user's project"),
})

/**
 * Tailwind configuration schema
 */
export const tailwindConfigSchema = z
  .object({
    config: z.record(z.any()).optional().describe("Tailwind config to merge"),
  })
  .optional()

/**
 * CSS variables schema
 */
export const cssVarsSchema = z
  .object({
    light: z.record(z.string()).optional().describe("Light mode CSS variables"),
    dark: z.record(z.string()).optional().describe("Dark mode CSS variables"),
  })
  .optional()

/**
 * Registry item schema
 * Represents a complete component with all its files and dependencies
 */
export const registryItemSchema = z.object({
  name: z.string().describe("Component name"),
  type: z.enum(["ui", "block", "template"]).describe("Component type"),
  description: z.string().describe("Component description"),
  dependencies: z.array(z.string()).default([]).describe("npm dependencies"),
  devDependencies: z.array(z.string()).default([]).describe("npm dev dependencies"),
  registryDependencies: z
    .array(z.string())
    .default([])
    .describe("Other registry components this depends on"),
  files: z.array(registryFileSchema).describe("Component files"),
  tailwind: tailwindConfigSchema,
  cssVars: cssVarsSchema,
})

/**
 * Registry index schema
 * List of all available components
 */
export const registryIndexSchema = z.array(
  z.object({
    name: z.string(),
    type: z.enum(["ui", "block", "template"]),
    description: z.string(),
  })
)

// Export types
export type RegistryFile = z.infer<typeof registryFileSchema>
export type RegistryItem = z.infer<typeof registryItemSchema>
export type RegistryIndex = z.infer<typeof registryIndexSchema>
export type TailwindConfig = z.infer<typeof tailwindConfigSchema>
export type CSSVars = z.infer<typeof cssVarsSchema>

// Made with Bob
