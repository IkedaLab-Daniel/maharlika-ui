# Maharlika UI - Implementation Guide

This guide provides detailed technical specifications for implementing each component and system in Maharlika UI.

---

## Table of Contents

1. [Project Setup](#project-setup)
2. [Package Specifications](#package-specifications)
3. [Component Specifications](#component-specifications)
4. [Registry System](#registry-system)
5. [CLI Implementation](#cli-implementation)
6. [Documentation Site](#documentation-site)

---

## Project Setup

### Initial Repository Structure

```bash
# Initialize git repository
git init
git branch -M main

# Create .gitignore
cat > .gitignore << EOF
node_modules/
dist/
.turbo/
.next/
.DS_Store
*.log
.env
.env.local
EOF

# Initialize pnpm workspace
pnpm init

# Create workspace configuration
cat > pnpm-workspace.yaml << EOF
packages:
  - 'apps/*'
  - 'packages/*'
EOF
```

### Root Package Configuration

```json
{
  "name": "maharlika-ui",
  "version": "0.0.0",
  "private": true,
  "description": "A shadcn-inspired component framework for government and civic applications",
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "test": "turbo run test",
    "lint": "turbo run lint",
    "format": "prettier --write \"**/*.{ts,tsx,md,json}\"",
    "changeset": "changeset",
    "version-packages": "changeset version",
    "release": "turbo run build && changeset publish"
  },
  "devDependencies": {
    "@changesets/cli": "^2.27.1",
    "@types/node": "^20.11.0",
    "prettier": "^3.2.4",
    "turbo": "^1.12.0",
    "typescript": "^5.3.3"
  },
  "packageManager": "pnpm@8.15.0",
  "engines": {
    "node": ">=18.0.0",
    "pnpm": ">=8.0.0"
  }
}
```

### Turbo Configuration

```json
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "test": {
      "dependsOn": ["build"],
      "outputs": ["coverage/**"]
    },
    "lint": {
      "outputs": []
    }
  }
}
```

### Root TypeScript Configuration

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "allowJs": true,
    "checkJs": false,
    "jsx": "react-jsx",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "./dist",
    "removeComments": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true
  },
  "exclude": ["node_modules", "dist", ".next", ".turbo"]
}
```

---

## Package Specifications

### 1. Utils Package (`packages/utils`)

**Purpose:** Shared utility functions used across all packages.

**Package.json:**
```json
{
  "name": "@maharlika-ui/utils",
  "version": "0.1.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    }
  },
  "scripts": {
    "build": "tsup src/index.ts --format esm,cjs --dts",
    "dev": "tsup src/index.ts --format esm,cjs --dts --watch",
    "test": "vitest"
  },
  "dependencies": {
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0"
  },
  "devDependencies": {
    "tsup": "^8.0.1",
    "vitest": "^1.2.0"
  }
}
```

**Core Functions:**

```typescript
// src/cn.ts
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Merge Tailwind CSS classes with proper precedence
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// src/format.ts
/**
 * Format date for Philippine locale
 */
export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date))
}

/**
 * Format currency in Philippine Peso
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP'
  }).format(amount)
}

// src/validators.ts
/**
 * Validate Philippine mobile number
 */
export function isValidPhoneNumber(phone: string): boolean {
  const phoneRegex = /^(\+63|0)?9\d{9}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

/**
 * Validate email address
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// src/index.ts
export { cn } from "./cn"
export { formatDate, formatCurrency } from "./format"
export { isValidPhoneNumber, isValidEmail } from "./validators"
```

---

### 2. Themes Package (`packages/themes`)

**Purpose:** Theme configurations and design tokens.

**Package.json:**
```json
{
  "name": "@maharlika-ui/themes",
  "version": "0.1.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsup src/index.ts --format esm,cjs --dts",
    "dev": "tsup src/index.ts --format esm,cjs --dts --watch"
  },
  "devDependencies": {
    "tsup": "^8.0.1"
  }
}
```

**Theme Structure:**

```typescript
// src/types.ts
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

export interface ThemeRadius {
  sm: string
  md: string
  lg: string
}

export interface Theme {
  name: string
  colors: {
    light: ThemeColors
    dark: ThemeColors
  }
  radius: ThemeRadius
}

// src/maharlika.ts
export const maharlikaTheme: Theme = {
  name: "maharlika",
  colors: {
    light: {
      primary: "8 31 114",
      primaryForeground: "255 255 255",
      secondary: "246 201 69",
      secondaryForeground: "8 31 114",
      background: "245 243 250",
      foreground: "17 24 39",
      card: "255 255 255",
      cardForeground: "17 24 39",
      muted: "243 244 246",
      mutedForeground: "107 114 128",
      accent: "239 246 255",
      accentForeground: "8 31 114",
      destructive: "239 68 68",
      destructiveForeground: "255 255 255",
      border: "229 231 235",
      input: "229 231 235",
      ring: "8 31 114"
    },
    dark: {
      primary: "147 197 253",
      primaryForeground: "8 31 114",
      secondary: "246 201 69",
      secondaryForeground: "8 31 114",
      background: "17 24 39",
      foreground: "243 244 246",
      card: "31 41 55",
      cardForeground: "243 244 246",
      muted: "55 65 81",
      mutedForeground: "156 163 175",
      accent: "31 41 55",
      accentForeground: "243 244 246",
      destructive: "239 68 68",
      destructiveForeground: "255 255 255",
      border: "55 65 81",
      input: "55 65 81",
      ring: "147 197 253"
    }
  },
  radius: {
    sm: "8px",
    md: "12px",
    lg: "20px"
  }
}

// src/index.ts
export { maharlikaTheme } from "./maharlika"
export type { Theme, ThemeColors, ThemeRadius } from "./types"
```

---

### 3. Registry Package (`packages/registry`)

**Purpose:** Registry resolution and component metadata management.

**Package.json:**
```json
{
  "name": "@maharlika-ui/registry",
  "version": "0.1.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsup src/index.ts --format esm,cjs --dts",
    "dev": "tsup src/index.ts --format esm,cjs --dts --watch"
  },
  "dependencies": {
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "tsup": "^8.0.1"
  }
}
```

**Schema Definitions:**

```typescript
// src/schema.ts
import { z } from "zod"

export const registryFileSchema = z.object({
  path: z.string(),
  content: z.string(),
  type: z.enum(["ui", "lib", "hook"]),
  target: z.string().optional()
})

export const registryItemSchema = z.object({
  name: z.string(),
  type: z.enum(["ui", "block", "template"]),
  description: z.string(),
  dependencies: z.array(z.string()).default([]),
  devDependencies: z.array(z.string()).default([]),
  registryDependencies: z.array(z.string()).default([]),
  files: z.array(registryFileSchema),
  tailwind: z.object({
    config: z.record(z.any()).optional()
  }).optional(),
  cssVars: z.object({
    light: z.record(z.string()).optional(),
    dark: z.record(z.string()).optional()
  }).optional()
})

export type RegistryFile = z.infer<typeof registryFileSchema>
export type RegistryItem = z.infer<typeof registryItemSchema>

// src/resolver.ts
export class RegistryResolver {
  private baseUrl: string

  constructor(baseUrl: string = "https://maharlika-ui.dev/registry") {
    this.baseUrl = baseUrl
  }

  async fetchComponent(name: string, type: "ui" | "block" | "template" = "ui"): Promise<RegistryItem> {
    const url = `${this.baseUrl}/${type}/${name}.json`
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`Component "${name}" not found in registry`)
    }

    const data = await response.json()
    return registryItemSchema.parse(data)
  }

  async resolveDependencies(item: RegistryItem): Promise<RegistryItem[]> {
    const dependencies: RegistryItem[] = []
    
    for (const dep of item.registryDependencies) {
      const depItem = await this.fetchComponent(dep)
      dependencies.push(depItem)
      
      // Recursively resolve nested dependencies
      const nestedDeps = await this.resolveDependencies(depItem)
      dependencies.push(...nestedDeps)
    }

    return dependencies
  }
}

// src/index.ts
export { RegistryResolver } from "./resolver"
export { registryItemSchema, registryFileSchema } from "./schema"
export type { RegistryItem, RegistryFile } from "./schema"
```

---

### 4. CLI Package (`packages/cli`)

**Purpose:** Command-line interface for installing components.

**Package.json:**
```json
{
  "name": "maharlika-ui",
  "version": "0.1.0",
  "description": "CLI for Maharlika UI component framework",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "bin": {
    "maharlika-ui": "./dist/index.js"
  },
  "scripts": {
    "build": "tsup src/index.ts --format esm --dts --shims",
    "dev": "tsup src/index.ts --format esm --dts --shims --watch"
  },
  "dependencies": {
    "@maharlika-ui/registry": "workspace:*",
    "commander": "^11.1.0",
    "prompts": "^2.4.2",
    "chalk": "^5.3.0",
    "ora": "^8.0.1",
    "execa": "^8.0.1",
    "fs-extra": "^11.2.0",
    "cosmiconfig": "^9.0.0"
  },
  "devDependencies": {
    "@types/prompts": "^2.4.9",
    "@types/fs-extra": "^11.0.4",
    "tsup": "^8.0.1"
  }
}
```

**CLI Structure:**

```typescript
// src/index.ts
#!/usr/bin/env node
import { Command } from "commander"
import { initCommand } from "./commands/init"
import { addCommand } from "./commands/add"
import { listCommand } from "./commands/list"

const program = new Command()

program
  .name("maharlika-ui")
  .description("CLI for Maharlika UI component framework")
  .version("0.1.0")

program
  .command("init")
  .description("Initialize Maharlika UI in your project")
  .option("-y, --yes", "Skip prompts and use defaults")
  .action(initCommand)

program
  .command("add <component>")
  .description("Add a component to your project")
  .option("-o, --overwrite", "Overwrite existing files")
  .option("-p, --path <path>", "Custom installation path")
  .action(addCommand)

program
  .command("list")
  .description("List all available components")
  .option("-t, --type <type>", "Filter by type (ui, block, template)")
  .action(listCommand)

program.parse()

// src/commands/init.ts
import prompts from "prompts"
import chalk from "chalk"
import ora from "ora"
import { writeFile, ensureDir } from "fs-extra"
import { execa } from "execa"

export async function initCommand(options: { yes?: boolean }) {
  console.log(chalk.bold.blue("\n🇵🇭 Maharlika UI Initialization\n"))

  const config = options.yes ? getDefaultConfig() : await promptConfig()
  
  const spinner = ora("Setting up Maharlika UI...").start()

  try {
    // Create config file
    await writeFile(
      "maharlika-ui.json",
      JSON.stringify(config, null, 2)
    )

    // Create directories
    await ensureDir("src/components/ui")
    await ensureDir("src/lib")

    // Install dependencies
    spinner.text = "Installing dependencies..."
    await execa("pnpm", ["add", "-D", "tailwindcss", "class-variance-authority", "clsx", "tailwind-merge"])

    // Create utils file
    await writeFile(
      "src/lib/utils.ts",
      `import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
`
    )

    spinner.succeed(chalk.green("Maharlika UI initialized successfully!"))
    
    console.log(chalk.cyan("\nNext steps:"))
    console.log("  1. Run: npx maharlika-ui add button")
    console.log("  2. Import and use components in your app\n")
  } catch (error) {
    spinner.fail(chalk.red("Initialization failed"))
    console.error(error)
    process.exit(1)
  }
}

async function promptConfig() {
  return await prompts([
    {
      type: "select",
      name: "style",
      message: "Which style would you like to use?",
      choices: [
        { title: "Default", value: "default" },
        { title: "Maharlika", value: "maharlika" }
      ]
    },
    {
      type: "toggle",
      name: "typescript",
      message: "Would you like to use TypeScript?",
      initial: true,
      active: "yes",
      inactive: "no"
    }
  ])
}

function getDefaultConfig() {
  return {
    style: "maharlika",
    typescript: true,
    tailwind: {
      config: "tailwind.config.ts",
      css: "src/app/globals.css",
      cssVariables: true
    },
    aliases: {
      components: "@/components",
      utils: "@/lib/utils"
    }
  }
}

// src/commands/add.ts
import chalk from "chalk"
import ora from "ora"
import { RegistryResolver } from "@maharlika-ui/registry"
import { writeFile, pathExists } from "fs-extra"
import { execa } from "execa"
import prompts from "prompts"

export async function addCommand(
  component: string,
  options: { overwrite?: boolean; path?: string }
) {
  const spinner = ora(`Fetching ${component}...`).start()

  try {
    const resolver = new RegistryResolver()
    const item = await resolver.fetchComponent(component)
    const dependencies = await resolver.resolveDependencies(item)

    spinner.succeed(chalk.green(`Found ${component}`))

    // Check for existing files
    const existingFiles = []
    for (const file of item.files) {
      const targetPath = options.path || file.target || file.path
      if (await pathExists(targetPath)) {
        existingFiles.push(targetPath)
      }
    }

    if (existingFiles.length > 0 && !options.overwrite) {
      const { overwrite } = await prompts({
        type: "confirm",
        name: "overwrite",
        message: `${existingFiles.length} file(s) already exist. Overwrite?`,
        initial: false
      })

      if (!overwrite) {
        console.log(chalk.yellow("Installation cancelled"))
        return
      }
    }

    // Install npm dependencies
    if (item.dependencies.length > 0) {
      spinner.start("Installing dependencies...")
      await execa("pnpm", ["add", ...item.dependencies])
      spinner.succeed("Dependencies installed")
    }

    // Write component files
    spinner.start("Writing files...")
    for (const file of item.files) {
      const targetPath = options.path || file.target || file.path
      await writeFile(targetPath, file.content)
    }
    spinner.succeed(chalk.green(`${component} installed successfully!`))

    console.log(chalk.cyan("\nImport in your code:"))
    console.log(chalk.gray(`  import { ${capitalize(component)} } from "@/components/ui/${component}"\n`))
  } catch (error) {
    spinner.fail(chalk.red(`Failed to install ${component}`))
    console.error(error)
    process.exit(1)
  }
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
```

---

## Component Specifications

### Button Component

**File:** `packages/ui/src/button.tsx`

```typescript
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@maharlika-ui/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

**Registry Entry:** `registry/ui/button.json`

```json
{
  "name": "button",
  "type": "ui",
  "description": "A customizable button component with multiple variants",
  "dependencies": [
    "@radix-ui/react-slot",
    "class-variance-authority"
  ],
  "registryDependencies": [],
  "files": [
    {
      "path": "ui/button.tsx",
      "type": "ui",
      "target": "components/ui/button.tsx"
    }
  ]
}
```

---

### RecruitmentHero Component

**File:** `packages/ui/src/recruitment-hero.tsx`

```typescript
import * as React from "react"
import { cn } from "@maharlika-ui/utils"
import { Button } from "./button"

export interface RecruitmentHeroProps extends React.HTMLAttributes<HTMLElement> {
  title: string
  subtitle?: string
  image?: string
  primaryAction?: {
    label: string
    href: string
  }
  secondaryAction?: {
    label: string
    href: string
  }
}

const RecruitmentHero = React.forwardRef<HTMLElement, RecruitmentHeroProps>(
  ({ className, title, subtitle, image, primaryAction, secondaryAction, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          "relative overflow-hidden bg-gradient-to-br from-primary to-primary/80 py-20 md:py-32",
          className
        )}
        {...props}
      >
        {image && (
          <div className="absolute inset-0 opacity-10">
            <img
              src={image}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        )}
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
              {title}
            </h1>
            
            {subtitle && (
              <p className="mb-8 text-lg text-primary-foreground/90 md:text-xl">
                {subtitle}
              </p>
            )}
            
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              {primaryAction && (
                <Button
                  size="lg"
                  variant="secondary"
                  asChild
                >
                  <a href={primaryAction.href}>{primaryAction.label}</a>
                </Button>
              )}
              
              {secondaryAction && (
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                  asChild
                >
                  <a href={secondaryAction.href}>{secondaryAction.label}</a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    )
  }
)
RecruitmentHero.displayName = "RecruitmentHero"

export { RecruitmentHero }
```

**Registry Entry:** `registry/blocks/recruitment-hero.json`

```json
{
  "name": "recruitment-hero",
  "type": "block",
  "description": "Hero section for recruitment portals",
  "dependencies": [],
  "registryDependencies": ["button"],
  "files": [
    {
      "path": "blocks/recruitment-hero.tsx",
      "type": "ui",
      "target": "components/blocks/recruitment-hero.tsx"
    }
  ]
}
```

---

## Next Steps

This implementation guide provides the foundation for building Maharlika UI. The next phase involves:

1. Setting up the actual monorepo structure
2. Implementing each package according to these specifications
3. Creating the remaining components
4. Building the documentation site
5. Testing and validation

Each component should follow the patterns established here, ensuring consistency across the framework.