#!/usr/bin/env node
import repl from "./repl.js";
import { Command } from "commander";
import { minioController, minio_controller_details } from "hyve-minio";

const cmd = new Command();
cmd.name("hyve").version("0.0.1").description("The Hyve Managed Hosting CLI developer tool");
cmd
  .option("--json", "Return the data in json format")
  .option("-c, --confirm", "Provides the user with a confirmation prompt")
  .option("-a, --auto", "Remove the user input prompts - all required values must be present in the arguments");

// CONTROLLERS --------------------------------------------------------------------------------------------------------------------------------------
cmd
  .command("repl")
  .description("Start REPL mode")
  .action(async () => {
    const opts = cmd.opts() ?? {};
    const { auto = false, confirm = false, json = false } = opts;
    await repl({ auto, confirm, json });
  });

cmd
  .command("minio")
  .description(minio_controller_details.description)
  .argument(minio_controller_details.argument.arg, minio_controller_details.argument.desc)
  .action(async (args?: string[]) => {
    const opts = cmd.opts() ?? {};
    const { auto = false, confirm = false, json = false } = opts;
    await minioController(args, { auto, confirm, json });
  });

cmd.parseAsync(process.argv);
