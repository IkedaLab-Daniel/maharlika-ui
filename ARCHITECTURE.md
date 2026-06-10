# Maharlika UI - Architecture Blueprint

## Overview

Maharlika UI is a shadcn-inspired component framework for government and civic applications. This document outlines the technical architecture, design decisions, and implementation strategy.

---

## Core Philosophy

### Source-Code Distribution Model

Unlike traditional npm packages, Maharlika UI distributes **editable source code** directly into user projects:

```bash
npx maharlika-ui add button
# Creates: src/components/ui/button.tsx (editable)
```

**Benefits:**
- Full customization control
- No version lock-in
- Zero runtime dependencies
- Tree-shakeable by default
- Framework-agnostic approach

---

## Technology Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.x | Component framework |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Styling system |
| Radix UI | Latest | Accessible primitives |
| Lucide React | Latest | Icon system |
| Next.js | 15.x | Framework compatibility |

### Build & Tooling

| Tool | Purpose |
|------|---------|
| pnpm | Workspace management |
| tsup | Package bundling |
| Changesets | Version management |
| Vitest | Unit testing |
| Prettier | Code formatting |
| ESLint | Code linting |

---

## Monorepo Structure

```
maharlika-ui/
├── apps/
│   ├── docs/                    # Next.js documentation site
│   │   ├── app/
│   │   ├── components/
│   │   ├── content/
│   │   └── public/
│   └── registry-site/           # Registry API (future)
│
├── packages/
│   ├── cli/                     # CLI tool
│   │   ├── src/
│   │   │   ├── commands/
│   │   │   ├── utils/
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── registry/                # Registry logic
│   │   ├── src/
│   │   │   ├── schema/
│   │   │   ├── resolver/
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── ui/                      # Component source (for development)
│   │   ├── src/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── ...
│   │   └── package.json
│   │
│   ├── themes/                  # Theme configurations
│   │   ├── src/
│   │   │   ├── maharlika.ts
│   │   │   └── tokens.ts
│   │   └── package.json
│   │
│   └── utils/                   # Shared utilities
│       ├── src/
│       │   ├── cn.ts
│       │   └── index.ts
│       └── package.json
│
├── registry/                    # Component registry files
│   ├── ui/                      # Primitive components
│   │   ├── button.json
│   │   ├── card.json
│   │   └── ...
│   │
│   ├── blocks/                  # Page sections
│   │   ├── recruitment-hero.json
│   │   ├── vacancy-grid.json
│   │   └── ...
│   │
│   └── templates/               # Full page templates
│       ├── recruitment-portal.json
│       └── ...
│
├── pnpm-workspace.yaml
├── package.json
├── tsconfig.json
└── turbo.json
```

---

## Design System

### Maharlika Theme Tokens

```css
/* Primary Colors - Philippine Flag Blue */
--primary: 8 31 114;              /* #081f72 */
--primary-foreground: 255 255 255; /* #ffffff */

/* Secondary Colors - Philippine Flag Yellow */
--secondary: 246 201 69;           /* #f6c945 */
--secondary-foreground: 8 31 114;  /* #081f72 */

/* Neutral Colors */
--background: 245 243 250;         /* #f5f3fa */
--foreground: 17 24 39;            /* #111827 */

/* Component Colors */
--card: 255 255 255;               /* #ffffff */
--card-foreground: 17 24 39;       /* #111827 */

--muted: 243 244 246;              /* #f3f4f6 */
--muted-foreground: 107 114 128;   /* #6b7280 */

--accent: 239 246 255;             /* #eff6ff */
--accent-foreground: 8 31 114;     /* #081f72 */

--destructive: 239 68 68;          /* #ef4444 */
--destructive-foreground: 255 255 255; /* #ffffff */

/* Border & Input */
--border: 229 231 235;             /* #e5e7eb */
--input: 229 231 235;              /* #e5e7eb */
--ring: 8 31 114;                  /* #081f72 */

/* Border Radius */
--radius-sm: 8px;
--radius-md: 12px;
--radius-lg: 20px;
```

### Typography Scale

```css
--font-sans: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', monospace;

/* Font Sizes */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
```

---

## Registry System

### Registry Architecture

The registry system follows shadcn's proven model:

```mermaid
graph TD
    A[User runs CLI] --> B[CLI reads registry]
    B --> C{Component exists?}
    C -->|Yes| D[Fetch component metadata]
    C -->|No| E[Show error]
    D --> F[Resolve dependencies]
    F --> G[Download source files]
    G --> H[Install in project]
    H --> I[Update imports]
```

### Registry JSON Schema

```typescript
interface RegistryItem {
  name: string;
  type: "ui" | "block" | "template";
  description: string;
  dependencies: string[];
  devDependencies: string[];
  registryDependencies: string[];
  files: RegistryFile[];
  tailwind?: {
    config?: Record<string, any>;
  };
  cssVars?: {
    light?: Record<string, string>;
    dark?: Record<string, string>;
  };
}

interface RegistryFile {
  path: string;
  content: string;
  type: "ui" | "lib" | "hook";
  target?: string;
}
```

### Example Registry Entry

```json
{
  "name": "button",
  "type": "ui",
  "description": "A customizable button component",
  "dependencies": [
    "class-variance-authority",
    "@radix-ui/react-slot"
  ],
  "registryDependencies": [],
  "files": [
    {
      "path": "ui/button.tsx",
      "type": "ui",
      "target": "components/ui/button.tsx"
    }
  ],
  "tailwind": {
    "config": {
      "theme": {
        "extend": {
          "borderRadius": {
            "lg": "var(--radius-lg)",
            "md": "var(--radius-md)",
            "sm": "var(--radius-sm)"
          }
        }
      }
    }
  }
}
```

---

## CLI Architecture

### Command Structure

```bash
maharlika-ui init [options]
maharlika-ui add <component> [options]
maharlika-ui list [options]
maharlika-ui upgrade [component] [options]
maharlika-ui diff <component> [options]
```

### CLI Flow

```mermaid
graph TD
    A[maharlika-ui add button] --> B[Detect project type]
    B --> C[Read config file]
    C --> D[Fetch registry data]
    D --> E[Resolve dependencies]
    E --> F[Check existing files]
    F --> G{Overwrite?}
    G -->|Yes| H[Write files]
    G -->|No| I[Skip]
    H --> J[Install npm deps]
    J --> K[Update config]
    K --> L[Success message]
```

### Configuration File

```json
{
  "$schema": "https://maharlika-ui.dev/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

---

## Component Architecture

### Component Categories

#### 1. Primitives (UI Package)
Basic building blocks with minimal dependencies:
- Button
- Input
- Textarea
- Select
- Badge
- Card
- Dialog
- Sheet
- Tabs
- Table
- Pagination
- Avatar
- Dropdown Menu
- Alert

#### 2. Civic Components (Blocks)
Domain-specific components for government use:
- RecruitmentHero
- JobSearch
- JobCard
- VacancyGrid
- FeatureCard
- GovernmentNavbar
- GovernmentFooter
- AnnouncementBanner
- ServiceCard
- DepartmentCard

#### 3. Templates
Complete page layouts:
- Recruitment Portal
- LGU Website
- University Recruitment Portal

### Component Design Pattern

```typescript
// Example: Button Component
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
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

---

## Accessibility Standards

### WCAG 2.1 AA Compliance

All components must meet:
- ✅ Keyboard navigation
- ✅ Screen reader support
- ✅ Focus management
- ✅ ARIA attributes
- ✅ Color contrast (4.5:1 minimum)
- ✅ Touch target size (44x44px minimum)

### Testing Strategy

```typescript
// Example accessibility test
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { Button } from './button'

expect.extend(toHaveNoViolations)

describe('Button Accessibility', () => {
  it('should not have accessibility violations', async () => {
    const { container } = render(<Button>Click me</Button>)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })
})
```

---

## Build & Release Process

### Build Pipeline

```mermaid
graph LR
    A[Code Change] --> B[Lint & Format]
    B --> C[Type Check]
    C --> D[Unit Tests]
    D --> E[Build Packages]
    E --> F[Integration Tests]
    F --> G[Changesets]
    G --> H[Publish]
```

### Versioning Strategy

Using Changesets for semantic versioning:

```bash
# Developer adds changeset
pnpm changeset

# CI creates version PR
pnpm changeset version

# CI publishes packages
pnpm changeset publish
```

### Package Publishing

```json
{
  "name": "@maharlika-ui/cli",
  "version": "0.1.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "bin": {
    "maharlika-ui": "./dist/index.js"
  },
  "files": [
    "dist"
  ]
}
```

---

## Documentation Strategy

### Documentation Site Structure

```
docs/
├── app/
│   ├── page.tsx                 # Homepage
│   ├── docs/
│   │   ├── getting-started/
│   │   ├── installation/
│   │   ├── components/
│   │   ├── blocks/
│   │   ├── templates/
│   │   ├── theming/
│   │   └── accessibility/
│   └── examples/
│
├── components/
│   ├── component-preview.tsx
│   ├── code-block.tsx
│   └── ...
│
└── content/
    ├── docs/
    │   ├── components/
    │   │   ├── button.mdx
    │   │   └── ...
    │   └── ...
    └── examples/
```

### Component Documentation Template

```mdx
---
title: Button
description: A customizable button component with multiple variants
component: true
---

## Installation

```bash
npx maharlika-ui add button
```

## Usage

```tsx
import { Button } from "@/components/ui/button"

export default function Example() {
  return <Button>Click me</Button>
}
```

## Examples

### Variants

<ComponentPreview name="button-variants" />

### Sizes

<ComponentPreview name="button-sizes" />

## API Reference

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | string | "default" | Button style variant |
| size | string | "default" | Button size |
| asChild | boolean | false | Render as child component |

## Accessibility

- Keyboard accessible
- Screen reader friendly
- Focus visible
```

---

## Development Workflow

### Local Development

```bash
# Install dependencies
pnpm install

# Start docs site
pnpm dev

# Build all packages
pnpm build

# Run tests
pnpm test

# Lint code
pnpm lint

# Format code
pnpm format
```

### Adding a New Component

1. Create component in `packages/ui/src/`
2. Add registry entry in `registry/ui/`
3. Create documentation in `apps/docs/content/docs/components/`
4. Add examples in `apps/docs/content/examples/`
5. Write tests
6. Update changelog

---

## Phase 1 Implementation Roadmap

### Week 1-2: Foundation
- [x] Monorepo setup
- [ ] TypeScript configuration
- [ ] Tailwind CSS v4 setup
- [ ] Build tooling (tsup)
- [ ] Changesets configuration

### Week 3-4: Core Infrastructure
- [ ] CLI scaffold
- [ ] Registry system
- [ ] Utils package
- [ ] Themes package

### Week 5-6: Primitive Components
- [ ] Button
- [ ] Card
- [ ] Badge
- [ ] Input
- [ ] Textarea
- [ ] Select

### Week 7-8: Civic Components
- [ ] RecruitmentHero
- [ ] JobCard
- [ ] VacancyGrid
- [ ] GovernmentNavbar
- [ ] GovernmentFooter

### Week 9-10: Templates & Documentation
- [ ] Recruitment Portal template
- [ ] Documentation site
- [ ] Component documentation
- [ ] Getting started guide

### Week 11-12: Polish & Release
- [ ] Accessibility testing
- [ ] CI/CD pipeline
- [ ] GitHub registry setup
- [ ] v0.1.0 release

---

## Success Metrics

### Technical Metrics
- ✅ 100% TypeScript coverage
- ✅ WCAG 2.1 AA compliance
- ✅ <100ms component render time
- ✅ <50KB bundle size per component
- ✅ 90%+ test coverage

### User Experience Metrics
- ✅ <30 seconds to install first component
- ✅ Zero configuration required
- ✅ Full customization capability
- ✅ Clear documentation

---

## Future Enhancements (Post v0.1.0)

### Phase 2: Enhanced Components
- Form components with validation
- Data table with sorting/filtering
- Calendar and date picker
- File upload component
- Rich text editor

### Phase 3: Advanced Features
- Component variants system
- Theme builder UI
- Component playground
- Figma integration
- VS Code extension

### Phase 4: Ecosystem
- Community registry
- Third-party themes
- Plugin system
- Starter templates marketplace

---

## References

- [shadcn/ui](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [React 19 Docs](https://react.dev/)

---

**Last Updated:** 2026-06-11
**Version:** 0.1.0-alpha
**Status:** Planning Phase