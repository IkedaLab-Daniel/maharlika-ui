import { z } from "zod"
import { cosmiconfig } from "cosmiconfig"

/**
 * Configuration schema for Maharlika UI
 */
export const configSchema = z.object({
  $schema: z.string().optional(),
  style: z.string().default("maharlika"),
  rsc: z.boolean().default(false),
  tsx: z.boolean().default(true),
  tailwind: z.object({
    config: z.string().default("tailwind.config.ts"),
    css: z.string().default("src/app/globals.css"),
    baseColor: z.string().default("slate"),
    cssVariables: z.boolean().default(true),
    prefix: z.string().default(""),
  }),
  aliases: z.object({
    components: z.string().default("@/components"),
    utils: z.string().default("@/lib/utils"),
    ui: z.string().default("@/components/ui"),
    lib: z.string().default("@/lib"),
    hooks: z.string().default("@/hooks"),
  }),
})

export type Config = z.infer<typeof configSchema>

/**
 * Default configuration
 */
export const defaultConfig: Config = {
  style: "maharlika",
  rsc: false,
  tsx: true,
  tailwind: {
    config: "tailwind.config.ts",
    css: "src/app/globals.css",
    baseColor: "slate",
    cssVariables: true,
    prefix: "",
  },
  aliases: {
    components: "@/components",
    utils: "@/lib/utils",
    ui: "@/components/ui",
    lib: "@/lib",
    hooks: "@/hooks",
  },
}

/**
 * Load configuration from file
 */
export async function loadConfig(cwd: string = process.cwd()): Promise<Config | null> {
  try {
    const explorer = cosmiconfig("maharlika-ui", {
      searchPlaces: [
        "maharlika-ui.json",
        "maharlika-ui.config.json",
        "maharlika-ui.config.js",
        "package.json",
      ],
    })

    const result = await explorer.search(cwd)

    if (!result) {
      return null
    }

    return configSchema.parse(result.config)
  } catch (error) {
    throw new Error(`Failed to load config: ${error}`)
  }
}

/**
 * Resolve path alias to actual path
 */
export function resolveAlias(alias: string, config: Config): string {
  // Remove @ prefix if present
  const cleanAlias = alias.startsWith("@/") ? alias.slice(2) : alias

  // Check if it matches any configured alias
  for (const [key, value] of Object.entries(config.aliases)) {
    const aliasValue = value as string
    const cleanValue = aliasValue.startsWith("@/") ? aliasValue.slice(2) : aliasValue
    if (cleanAlias.startsWith(cleanValue)) {
      return cleanAlias
    }
  }

  return cleanAlias
}

// Made with Bob
