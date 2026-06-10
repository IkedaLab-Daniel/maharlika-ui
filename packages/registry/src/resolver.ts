import { registryItemSchema, registryIndexSchema, type RegistryItem, type RegistryIndex } from "./schema"

/**
 * Registry resolver configuration
 */
export interface ResolverConfig {
  baseUrl?: string
  timeout?: number
}

/**
 * Default registry base URL
 */
const DEFAULT_BASE_URL = "https://maharlika-ui.dev/registry"

/**
 * Registry resolver
 * Fetches and resolves component metadata from the registry
 */
export class RegistryResolver {
  private baseUrl: string
  private timeout: number

  constructor(config: ResolverConfig = {}) {
    this.baseUrl = config.baseUrl || DEFAULT_BASE_URL
    this.timeout = config.timeout || 10000
  }

  /**
   * Fetch a component from the registry
   * 
   * @param name - Component name
   * @param type - Component type (ui, block, template)
   * @returns Registry item
   * 
   * @example
   * ```ts
   * const resolver = new RegistryResolver()
   * const button = await resolver.fetchComponent("button", "ui")
   * ```
   */
  async fetchComponent(name: string, type: "ui" | "block" | "template" = "ui"): Promise<RegistryItem> {
    const url = `${this.baseUrl}/${type}/${name}.json`
    
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), this.timeout)

      const response = await fetch(url, {
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`Component "${name}" not found in registry`)
        }
        throw new Error(`Failed to fetch component: ${response.statusText}`)
      }

      const data = await response.json()
      return registryItemSchema.parse(data)
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          throw new Error(`Request timeout while fetching component "${name}"`)
        }
        throw error
      }
      throw new Error(`Unknown error while fetching component "${name}"`)
    }
  }

  /**
   * Fetch the registry index
   * 
   * @returns List of all available components
   * 
   * @example
   * ```ts
   * const resolver = new RegistryResolver()
   * const index = await resolver.fetchIndex()
   * console.log(index) // [{ name: "button", type: "ui", description: "..." }, ...]
   * ```
   */
  async fetchIndex(): Promise<RegistryIndex> {
    const url = `${this.baseUrl}/index.json`

    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), this.timeout)

      const response = await fetch(url, {
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error(`Failed to fetch registry index: ${response.statusText}`)
      }

      const data = await response.json()
      return registryIndexSchema.parse(data)
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          throw new Error("Request timeout while fetching registry index")
        }
        throw error
      }
      throw new Error("Unknown error while fetching registry index")
    }
  }

  /**
   * Resolve all dependencies for a component
   * Returns a flat list of all dependencies (including nested)
   * 
   * @param item - Registry item
   * @returns Array of dependency items
   * 
   * @example
   * ```ts
   * const resolver = new RegistryResolver()
   * const button = await resolver.fetchComponent("button")
   * const deps = await resolver.resolveDependencies(button)
   * ```
   */
  async resolveDependencies(item: RegistryItem): Promise<RegistryItem[]> {
    const dependencies: RegistryItem[] = []
    const seen = new Set<string>()

    const resolve = async (currentItem: RegistryItem) => {
      for (const dep of currentItem.registryDependencies) {
        if (seen.has(dep)) {
          continue
        }

        seen.add(dep)

        try {
          const depItem = await this.fetchComponent(dep)
          dependencies.push(depItem)

          // Recursively resolve nested dependencies
          await resolve(depItem)
        } catch (error) {
          throw new Error(`Failed to resolve dependency "${dep}": ${error}`)
        }
      }
    }

    await resolve(item)
    return dependencies
  }

  /**
   * Get all npm dependencies for a component and its registry dependencies
   * 
   * @param item - Registry item
   * @returns Object with dependencies and devDependencies
   * 
   * @example
   * ```ts
   * const resolver = new RegistryResolver()
   * const button = await resolver.fetchComponent("button")
   * const deps = await resolver.getAllDependencies(button)
   * // { dependencies: ["react", ...], devDependencies: ["@types/react", ...] }
   * ```
   */
  async getAllDependencies(item: RegistryItem): Promise<{
    dependencies: string[]
    devDependencies: string[]
  }> {
    const allDeps = new Set<string>(item.dependencies)
    const allDevDeps = new Set<string>(item.devDependencies)

    const registryDeps = await this.resolveDependencies(item)

    for (const dep of registryDeps) {
      dep.dependencies.forEach((d: string) => allDeps.add(d))
      dep.devDependencies.forEach((d: string) => allDevDeps.add(d))
    }

    return {
      dependencies: Array.from(allDeps),
      devDependencies: Array.from(allDevDeps),
    }
  }

  /**
   * Search components by name or description
   * 
   * @param query - Search query
   * @returns Matching components
   * 
   * @example
   * ```ts
   * const resolver = new RegistryResolver()
   * const results = await resolver.search("button")
   * ```
   */
  async search(query: string): Promise<RegistryIndex> {
    const index = await this.fetchIndex()
    const lowerQuery = query.toLowerCase()

    return index.filter(
      (item: { name: string; type: string; description: string }) =>
        item.name.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery)
    )
  }
}

// Made with Bob
