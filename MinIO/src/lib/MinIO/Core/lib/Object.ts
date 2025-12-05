import inquirer from "inquirer";
import Response, { type MinIOResponse } from "../../../Response.js";
import Command, { MinIOCLIGlobalOptions, type CommandOptions } from "../../../Command.js";

export type SubCommand = "copy" | "diff" | "download" | "help";

export default class Object {
  private constructor() {}

  public static init = (): Object => new Object();

  // ------------------------------------------------------------------------------------------------------------------
  public controller = async (args: string[] = [], opts?: Partial<CommandOptions>): Promise<MinIOResponse> => {
    var [command, ...args] = args;
    const minio_opts: Partial<MinIOCLIGlobalOptions> = { json: !!opts?.json };

    switch (command as SubCommand) {
      case "copy":
        var [src, dest, ..._] = args;
        var recursive = args.includes("--recursive", 2) || undefined;
        if (!opts?.auto) {
          while (!src || !dest) {
            const questions: any = [];
            if (!src) questions.push({ type: "input", name: "src", message: "Enter a src: " });
            if (!dest) questions.push({ type: "input", name: "dest", message: "Enter a dest: " });
            if (recursive === undefined) questions.push({ type: "confirm", name: "recursive", message: "Set recursion", default: false });
            const answers = await inquirer.prompt(questions);
            if (answers.src) src = answers.src;
            if (answers.dest) dest = answers.dest;
            if (recursive === undefined) recursive = answers.recursive;
            if (opts?.confirm) {
              var msg = `${command} ${Object.name} configuration:\n\n`;
              msg += `src: ${src}\n`;
              msg += `dest: ${dest}\n`;
              msg += `recursive: ${recursive}\n`;
              msg += "Please confirm if this configuration is correct: ";
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message: msg, default: false }]);
              if (!confirmation.p) {
                src = "";
                dest = "";
                recursive = undefined;
              }
            }
          }
        }
        return this.copy(src, dest, !!recursive, minio_opts);

      case "diff":
        var [src, dest, ..._] = args;
        if (!opts?.auto) {
          while (!src || !dest) {
            const questions: any = [];
            if (!src) questions.push({ type: "input", name: "src", message: "Enter a src: " });
            if (!dest) questions.push({ type: "input", name: "dest", message: "Enter a dest: " });
            const answers = await inquirer.prompt(questions);
            if (answers.src) src = answers.src;
            if (answers.dest) dest = answers.dest;
            if (opts?.confirm) {
              var msg = `${command} ${Object.name} configuration:\n\n`;
              msg += `src: ${src}\n`;
              msg += `dest: ${dest}\n`;
              msg += "Please confirm if this configuration is correct: ";
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message: msg, default: false }]);
              if (!confirmation.p) {
                src = "";
                dest = "";
              }
            }
          }
        }
        return this.diff(src, dest, minio_opts);

      case "download":
        var [src, dest, ..._] = args;
        if (!opts?.auto) {
          while (!src || !dest) {
            const questions: any = [];
            if (!src) questions.push({ type: "input", name: "src", message: "Enter a src: " });
            if (!dest) questions.push({ type: "input", name: "dest", message: "Enter a dest: " });
            const answers = await inquirer.prompt(questions);
            if (answers.src) src = answers.src;
            if (answers.dest) dest = answers.dest;
            if (opts?.confirm) {
              var msg = `${command} ${Object.name} configuration:\n\n`;
              msg += `src: ${src}\n`;
              msg += `dest: ${dest}\n`;
              msg += "Please confirm if this configuration is correct: ";
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message: msg, default: false }]);
              if (!confirmation.p) {
                src = "";
                dest = "";
              }
            }
          }
        }
        return this.download(src, dest, minio_opts);

      case "help":
        return { ...Response.ok, msg: "Minio Object help", data: Object.controllerHelp() };

      default:
        return { ...Response.bad, msg: `Unknown object subcommand: ${command}\nFor more information run the subcommand 'help'` };
    }
  };

  private static controllerHelp = (): string => {
    var msg = "Subcommands:\n";
    msg += `\tcopy:\n\t\tdescription: \n\t\targs: \n\t\treturns: \n`;
    msg += `\tdiff:\n\t\tdescription: \n\t\targs: \n\t\treturns: \n`;
    msg += `\tdownload:\n\t\tdescription: \n\t\targs: \n\t\treturns: \n`;
    return msg;
  };

  private static name = "Object";

  // ------------------------------------------------------------------------------------------------------------------
  public copy = async (src: string, dest: string, recursive?: boolean, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!src || !dest) return Response.missingValuesError(["src", "dest"]);
    var cmd = `cp`;
    if (recursive) cmd = `${cmd} --recursive`;
    cmd = `${cmd} ${src} ${dest}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public diff = async (src: string, dest: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!src || !dest) return Response.missingValuesError(["src", "dest"]);
    const cmd = `diff ${src} ${dest}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public download = async (src: string, dest: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!src || !dest) return Response.missingValuesError(["src", "dest"]);
    const cmd = `get ${src} ${dest}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public value = () => ({});
}
