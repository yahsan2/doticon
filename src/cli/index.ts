/**
 * CLI entry point for dotown pixel art icon library.
 *
 * Subcommands:
 *   list              - List all icon names grouped by category
 *   preview <name>    - Render the specified icon to the terminal
 */

/* eslint-disable @typescript-eslint/no-require-imports */
declare const process: {
  argv: string[];
  exit(code?: number): never;
};

import { iconRegistry, iconNames, getIconsGroupedByCategory } from "./iconData";
import { renderIconToTerminal } from "./render";

function printHelp(): void {
  console.log(`
dotown - Pixel art icon CLI

Usage:
  dotown list              List all icons grouped by category
  dotown preview <name>    Preview an icon in the terminal

Examples:
  dotown list
  dotown preview cat
  dotown preview onigiri
`.trim());
}

function printAvailableIcons(): void {
  console.log("\nAvailable icons:");
  for (const name of iconNames) {
    console.log(`  ${name}`);
  }
}

function runList(): void {
  const grouped = getIconsGroupedByCategory();

  for (const [category, entries] of Object.entries(grouped)) {
    console.log(`\n[${category}]`);
    for (const [name] of entries) {
      console.log(`  ${name}`);
    }
  }
}

function runPreview(name: string | undefined): void {
  if (!name) {
    console.error("Error: Please specify an icon name.");
    console.error("Usage: dotown preview <name>");
    printAvailableIcons();
    process.exit(1);
  }

  const entry = iconRegistry[name];
  if (!entry) {
    console.error(`Error: Unknown icon "${name}".`);
    printAvailableIcons();
    process.exit(1);
  }

  console.log(`\n${name} (${entry.category}):\n`);
  console.log(renderIconToTerminal(entry.grid, entry.palette));
  console.log();
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

const subcommand = process.argv[2] as string | undefined;

switch (subcommand) {
  case "list":
    runList();
    break;
  case "preview":
    runPreview(process.argv[3]);
    break;
  default:
    if (subcommand) {
      console.error(`Error: Unknown command "${subcommand}".`);
    }
    printHelp();
    process.exit(1);
}
