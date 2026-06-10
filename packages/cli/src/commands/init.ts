import prompts from "prompts"
import chalk from "chalk"
import ora from "ora"
import { writeFile, ensureDir } from "fs-extra"
import { execa } from "execa"
import { defaultConfig, type Config } from "../config"

interface InitOptions {
  yes?: boolean
  cwd: string
}

export async function initCommand(options: InitOptions) {
  console.log(chalk.bold.blue("\n🇵🇭 Maharlika UI Initialization\n"))

  const config = options.yes ? defaultConfig : await promptConfig()

  const spinner = ora("Setting up Maharlika UI...").start()

  try {
    // Create config file
    await writeFile(
      `${options.cwd}/maharlika-ui.json`,
      JSON.stringify(config, null, 2)
    )

    // Create directories
    await ensureDir(`${options.cwd}/src/components/ui`)
    await ensureDir(`${options.cwd}/src/lib`)

    spinner.text = "Installing dependencies..."

    // Install dependencies
    await execa("pnpm", [
      "add",
      "-D",
      "tailwindcss",
      "class-variance-authority",
      "clsx",
      "tailwind-merge",
    ], {
      cwd: options.cwd,
    })

    // Create utils file
    const utilsContent = `import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
`

    await writeFile(`${options.cwd}/src/lib/utils.ts`, utilsContent)

    spinner.succeed(chalk.green("Maharlika UI initialized successfully!"))

    console.log(chalk.cyan("\nNext steps:"))
    console.log("  1. Run: npx maharlika-ui add button")
    console.log("  2. Import and use components in your app\n")
  } catch (error) {
    spinner.fail(chalk.red("Initialization failed"))
    console.error(error)
    throw error
  }
}

async function promptConfig(): Promise<Config> {
  const answers = await prompts([
    {
      type: "select",
      name: "style",
      message: "Which style would you like to use?",
      choices: [
        { title: "Maharlika (Default)", value: "maharlika" },
        { title: "Default", value: "default" },
      ],
      initial: 0,
    },
    {
      type: "toggle",
      name: "typescript",
      message: "Would you like to use TypeScript?",
      initial: true,
      active: "yes",
      inactive: "no",
    },
    {
      type: "toggle",
      name: "cssVariables",
      message: "Would you like to use CSS variables for theming?",
      initial: true,
      active: "yes",
      inactive: "no",
    },
  ])

  return {
    ...defaultConfig,
    style: answers.style || "maharlika",
    tsx: answers.typescript !== false,
    tailwind: {
      ...defaultConfig.tailwind,
      cssVariables: answers.cssVariables !== false,
    },
  }
}

// Made with Bob
