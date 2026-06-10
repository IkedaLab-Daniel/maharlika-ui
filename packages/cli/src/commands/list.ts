import chalk from "chalk"
import ora from "ora"
import { RegistryResolver } from "@maharlika-ui/registry"

interface ListOptions {
  type?: "ui" | "block" | "template"
  cwd: string
}

export async function listCommand(options: ListOptions) {
  const spinner = ora("Fetching components...").start()

  try {
    const resolver = new RegistryResolver()
    const index = await resolver.fetchIndex()

    spinner.succeed(chalk.green("Components loaded"))

    // Filter by type if specified
    const filtered = options.type
      ? index.filter((item: any) => item.type === options.type)
      : index

    if (filtered.length === 0) {
      console.log(chalk.yellow("\nNo components found"))
      return
    }

    // Group by type
    const grouped = filtered.reduce(
      (acc: Record<string, any[]>, item: any) => {
        if (!acc[item.type]) {
          acc[item.type] = []
        }
        acc[item.type]!.push(item)
        return acc
      },
      {} as Record<string, any[]>
    )

    // Display components
    console.log(chalk.bold("\n📦 Available Components\n"))

    for (const [type, items] of Object.entries(grouped)) {
      const typeLabel = type.charAt(0).toUpperCase() + type.slice(1)
      console.log(chalk.bold.cyan(`${typeLabel} Components:`))

      for (const item of items as any[]) {
        console.log(`  ${chalk.green("●")} ${chalk.bold(item.name)}`)
        console.log(`    ${chalk.gray(item.description)}`)
      }

      console.log()
    }

    console.log(chalk.cyan("To add a component, run:"))
    console.log(chalk.gray("  npx maharlika-ui add <component-name>\n"))
  } catch (error) {
    spinner.fail(chalk.red("Failed to fetch components"))
    console.error(error)
    throw error
  }
}

// Made with Bob
