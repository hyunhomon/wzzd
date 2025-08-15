#!/usr/bin/env node
import { Command } from "commander";

const program = new Command();

program
  .name("wzzd")
  .description("Awesome UI Wizard")
  .version("1.0.0");

program
  .command("create")
  .argument("[url]", "Figma file URL")
  .description("create a new project")
  .action(async (url) => {
    console.log("create");
  });

program
  .command("inject")
  .argument("<url>", "Figma file URL")
  .description("inject into an existing project")
  .option("--theme", "inject only theme")
  .option("--asset", "inject only asset")
  .action(async (url, options) => {
    console.log("inject");
  });

program.parse();
