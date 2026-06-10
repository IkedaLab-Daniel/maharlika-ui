import chalk from "chalk"
import ora from "ora"
import prompts from "prompts"
import { writeFile, pathExists } from "fs-extra"
import { execa } from "execa"
import { RegistryResolver } from "@maharlika-ui/registry"
import { loadConfig, resolveAlias } from "../config"

interface AddOptions {
  yes?: boolean
  overwrite?: boolean
  cwd: string
  path?: string
}

export async function addCommand(components: string[], options: AddOptions) {
  const config = await loadConfig(options.cwd)

  if (!config) {
    console.error(
      chalk.red(
        "Configuration not found. Please run `maharlika-ui init` first."
      )
    )
    process.exit(1)
  }

  const resolver = new RegistryResolver()

  for (const component of components) {
    await addComponent(component, options, config, resolver)
  }
}

async function addComponent(
  component: string,
  options: AddOptions,
  config: any,
  resolver: RegistryResolver
) {
  const spinner = ora(`Fetching ${component}...`).start()

  try {
    // Fetch component from registry
    const item = await resolver.fetchComponent(component)
    const dependencies = await resolver.resolveDependencies(item)

    spinner.succeed(chalk.green(`Found ${component}`))

    // Check for existing files
    const existingFiles: string[] = []
    for (const file of item.files) {
      const targetPath = options.path || file.target || file.path
      const fullPath = `${options.cwd}/${resolveAlias(targetPath, config)}`

      if (await pathExists(fullPath)) {
        existingFiles.push(targetPath)
      }
    }

    // Prompt for overwrite if files exist
    if (existingFiles.length > 0 && !options.overwrite && !options.yes) {
      const { overwrite } = await prompts({
        type: "confirm",
        name: "overwrite",
        message: `${existingFiles.length} file(s) already exist. Overwrite?`,
        initial: false,
      })

      if (!overwrite) {
        console.log(chalk.yellow("Installation cancelled"))
        return
      }
    }

    // Install npm dependencies
    if (item.dependencies.length > 0) {
      spinner.start("Installing dependencies...")
      await execa("pnpm", ["add", ...item.dependencies], {
        cwd: options.cwd,
      })
      spinner.succeed("Dependencies installed")
    }

    // Install dev dependencies
    if (item.devDependencies.length > 0) {
      spinner.start("Installing dev dependencies...")
      await execa("pnpm", ["add", "-D", ...item.devDependencies], {
        cwd: options.cwd,
      })
      spinner.succeed("Dev dependencies installed")
    }

    // Write component files
    spinner.start("Writing files...")
    for (const file of item.files) {
      const targetPath = options.path || file.target || file.path
      const fullPath = `${options.cwd}/${resolveAlias(targetPath, config)}`

      await writeFile(fullPath, file.content)
    }

    spinner.succeed(chalk.green(`${component} installed successfully!`))

    // Show usage instructions
    console.log(chalk.cyan("\nImport in your code:"))
    const componentName = component
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("")

    console.log(
      chalk.gray(
        `  import { ${componentName} } from "${config.aliases.ui}/${component}"\n`
      )
    )
  } catch (error) {
    spinner.fail(chalk.red(`Failed to install ${component}`))
    console.error(error)
    throw error
  }
}

// Made with Bob
