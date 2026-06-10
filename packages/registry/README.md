# @maharlika-ui/registry

Registry resolution and component metadata management for Maharlika UI.

## Installation

```bash
pnpm add @maharlika-ui/registry
```

## Usage

### Fetching Components

```typescript
import { RegistryResolver } from "@maharlika-ui/registry"

const resolver = new RegistryResolver()

// Fetch a component
const button = await resolver.fetchComponent("button", "ui")

// Fetch with custom base URL
const customResolver = new RegistryResolver({
  baseUrl: "https://custom-registry.com",
  timeout: 5000,
})
```

### Resolving Dependencies

```typescript
import { RegistryResolver } from "@maharlika-ui/registry"

const resolver = new RegistryResolver()
const button = await resolver.fetchComponent("button")

// Get all registry dependencies
const deps = await resolver.resolveDependencies(button)

// Get all npm dependencies (including from registry deps)
const allDeps = await resolver.getAllDependencies(button)
// { dependencies: ["react", ...], devDependencies: ["@types/react", ...] }
```

### Searching Components

```typescript
import { RegistryResolver } from "@maharlika-ui/registry"

const resolver = new RegistryResolver()

// Search by name or description
const results = await resolver.search("button")

// Get full registry index
const index = await resolver.fetchIndex()
```

### Schema Validation

```typescript
import { registryItemSchema, type RegistryItem } from "@maharlika-ui/registry"

// Validate registry data
const data = {
  name: "button",
  type: "ui",
  description: "A button component",
  dependencies: ["react"],
  files: [
    {
      path: "ui/button.tsx",
      content: "...",
      type: "ui",
    },
  ],
}

const validated: RegistryItem = registryItemSchema.parse(data)
```

## API Reference

### RegistryResolver

#### Constructor

```typescript
new RegistryResolver(config?: ResolverConfig)
```

**Config Options:**
- `baseUrl?: string` - Base URL for registry (default: `https://maharlika-ui.dev/registry`)
- `timeout?: number` - Request timeout in ms (default: `10000`)

#### Methods

- `fetchComponent(name: string, type?: "ui" | "block" | "template"): Promise<RegistryItem>`
- `fetchIndex(): Promise<RegistryIndex>`
- `resolveDependencies(item: RegistryItem): Promise<RegistryItem[]>`
- `getAllDependencies(item: RegistryItem): Promise<{ dependencies: string[], devDependencies: string[] }>`
- `search(query: string): Promise<RegistryIndex>`

### Types

```typescript
interface RegistryItem {
  name: string
  type: "ui" | "block" | "template"
  description: string
  dependencies: string[]
  devDependencies: string[]
  registryDependencies: string[]
  files: RegistryFile[]
  tailwind?: TailwindConfig
  cssVars?: CSSVars
}

interface RegistryFile {
  path: string
  content: string
  type: "ui" | "lib" | "hook"
  target?: string
}
```

## License

MIT