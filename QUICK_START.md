# Maharlika UI - Quick Start Guide

This guide will help you get started with implementing Maharlika UI based on the architecture and roadmap.

---

## Prerequisites

Before you begin, ensure you have:

- **Node.js** 18.0.0 or higher
- **pnpm** 8.0.0 or higher
- **Git** installed
- **VS Code** (recommended) with extensions:
  - ESLint
  - Prettier
  - TypeScript and JavaScript Language Features

---

## Step 1: Initialize the Monorepo

```bash
# Navigate to project directory
cd maharlika-ui

# Initialize pnpm
pnpm init

# Create workspace configuration
cat > pnpm-workspace.yaml << 'EOF'
packages:
  - 'apps/*'
  - 'packages/*'
EOF

# Install root dependencies
pnpm add -D -w turbo typescript prettier @changesets/cli
pnpm add -D -w @types/node

# Create directory structure
mkdir -p apps/docs apps/registry-site
mkdir -p packages/cli packages/registry packages/ui packages/themes packages/utils
mkdir -p registry/ui registry/blocks registry/templates
```

---

## Step 2: Configure Root Files

### Create `turbo.json`

```bash
cat > turbo.json << 'EOF'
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
EOF
```

### Create `tsconfig.json`

```bash
cat > tsconfig.json << 'EOF'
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
EOF
```

### Update root `package.json`

```json
{
  "name": "maharlika-ui",
  "version": "0.0.0",
  "private": true,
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

---

## Step 3: Set Up Utils Package

```bash
cd packages/utils

# Initialize package
pnpm init

# Install dependencies
pnpm add clsx tailwind-merge
pnpm add -D tsup vitest @types/node typescript
```

### Create `packages/utils/package.json`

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
    "vitest": "^1.2.0",
    "@types/node": "^20.11.0",
    "typescript": "^5.3.3"
  }
}
```

### Create source files

```bash
mkdir -p src

# Create cn utility
cat > src/cn.ts << 'EOF'
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
EOF

# Create index
cat > src/index.ts << 'EOF'
export { cn } from "./cn"
EOF

# Build the package
pnpm build
```

---

## Step 4: Set Up Themes Package

```bash
cd ../themes

# Initialize package
pnpm init

# Install dependencies
pnpm add -D tsup typescript @types/node
```

### Create `packages/themes/package.json`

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
    "tsup": "^8.0.1",
    "typescript": "^5.3.3",
    "@types/node": "^20.11.0"
  }
}
```

### Create theme files

```bash
mkdir -p src

# Create types
cat > src/types.ts << 'EOF'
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
EOF

# Create Maharlika theme
cat > src/maharlika.ts << 'EOF'
import { Theme } from "./types"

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
EOF

# Create index
cat > src/index.ts << 'EOF'
export { maharlikaTheme } from "./maharlika"
export type { Theme, ThemeColors, ThemeRadius } from "./types"
EOF

# Build the package
pnpm build
```

---

## Step 5: Initialize Changesets

```bash
# Return to root
cd ../..

# Initialize changesets
pnpm changeset init

# This creates .changeset directory with config
```

---

## Step 6: Set Up Git

```bash
# Initialize git if not already done
git init
git branch -M main

# Create .gitignore
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
.pnp
.pnp.js

# Build outputs
dist/
.next/
out/
build/

# Turbo
.turbo/

# Testing
coverage/

# Environment
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

# OS
.DS_Store
*.pem
Thumbs.db

# IDE
.vscode/*
!.vscode/extensions.json
!.vscode/settings.json
.idea/
*.swp
*.swo
*~

# Misc
*.log
.cache/
EOF

# Initial commit
git add .
git commit -m "chore: initial project setup"
```

---

## Step 7: Verify Setup

```bash
# Install all dependencies
pnpm install

# Build all packages
pnpm build

# Verify structure
tree -L 2 -I node_modules
```

Expected output:
```
.
├── apps
│   ├── docs
│   └── registry-site
├── packages
│   ├── cli
│   ├── registry
│   ├── themes
│   ├── ui
│   └── utils
├── registry
│   ├── blocks
│   ├── templates
│   └── ui
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.json
└── turbo.json
```

---

## Next Steps

Now that the foundation is set up, proceed with:

1. **Implement Registry Package** - See [`IMPLEMENTATION_GUIDE.md`](./IMPLEMENTATION_GUIDE.md#3-registry-package)
2. **Build CLI Package** - See [`IMPLEMENTATION_GUIDE.md`](./IMPLEMENTATION_GUIDE.md#4-cli-package)
3. **Create UI Components** - See [`IMPLEMENTATION_GUIDE.md`](./IMPLEMENTATION_GUIDE.md#component-specifications)
4. **Set Up Documentation Site** - See [`ROADMAP.md`](./ROADMAP.md#phase-4-documentation-week-9-10)

---

## Development Workflow

### Adding a New Package

```bash
# Create package directory
mkdir -p packages/new-package/src

# Initialize package
cd packages/new-package
pnpm init

# Add to workspace (already done via pnpm-workspace.yaml)

# Install dependencies
pnpm add <dependencies>
pnpm add -D tsup typescript

# Create package.json scripts
# Create source files
# Build package
pnpm build
```

### Running Development Mode

```bash
# Run all packages in dev mode
pnpm dev

# Run specific package
pnpm --filter @maharlika-ui/utils dev
```

### Building Packages

```bash
# Build all packages
pnpm build

# Build specific package
pnpm --filter @maharlika-ui/cli build
```

### Testing

```bash
# Run all tests
pnpm test

# Run tests for specific package
pnpm --filter @maharlika-ui/utils test
```

---

## Troubleshooting

### pnpm install fails
```bash
# Clear cache and reinstall
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

### Build fails
```bash
# Clean and rebuild
pnpm --filter @maharlika-ui/utils clean
pnpm --filter @maharlika-ui/utils build
```

### TypeScript errors
```bash
# Check TypeScript configuration
pnpm tsc --noEmit

# Ensure all packages are built
pnpm build
```

---

## Useful Commands

```bash
# Add dependency to specific package
pnpm --filter @maharlika-ui/cli add commander

# Add dev dependency to root
pnpm add -D -w prettier

# Run script in all packages
pnpm -r run build

# Update all dependencies
pnpm update -r

# Check for outdated packages
pnpm outdated -r
```

---

## Resources

- [pnpm Workspace Documentation](https://pnpm.io/workspaces)
- [Turbo Documentation](https://turbo.build/repo/docs)
- [Changesets Documentation](https://github.com/changesets/changesets)
- [tsup Documentation](https://tsup.egoist.dev/)
- [shadcn/ui Source Code](https://github.com/shadcn-ui/ui)

---

**Ready to start building?** Follow the [`IMPLEMENTATION_GUIDE.md`](./IMPLEMENTATION_GUIDE.md) for detailed component specifications! 🚀