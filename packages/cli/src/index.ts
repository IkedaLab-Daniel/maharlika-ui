#!/usr/bin/env node
import { Command } from "commander"
import { initCommand } from "./commands/init"
import { addCommand } from "./commands/add"
import { listCommand } from "./commands/list"

const packageJson = {
  name: "maharlika-ui",
  version: "0.1.0",
  description: "CLI for Maharlika UI component framework",
}

async function main() {
  const program = new Command()

  program
    .name(packageJson.name)
    .description(packageJson.description)
    .version(packageJson.version, "-v, --version", "Display version number")

  program
    .command("init")
    .description("Initialize Maharlika UI in your project")
    .option("-y, --yes", "Skip prompts and use defaults", false)
    .option("-c, --cwd <cwd>", "Working directory", process.cwd())
    .action(initCommand)

  program
    .command("add")
    .description("Add a component to your project")
    .argument("<components...>", "Component names to add")
    .option("-y, --yes", "Skip confirmation prompts", false)
    .option("-o, --overwrite", "Overwrite existing files", false)
    .option("-c, --cwd <cwd>", "Working directory", process.cwd())
    .option("-p, --path <path>", "Custom installation path")
    .action(addCommand)

  program
    .command("list")
    .description("List all available components")
    .option("-t, --type <type>", "Filter by type (ui, block, template)")
    .option("-c, --cwd <cwd>", "Working directory", process.cwd())
    .action(listCommand)

  program.parse()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

// Made with Bob
