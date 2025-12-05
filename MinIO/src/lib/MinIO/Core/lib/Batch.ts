import inquirer from "inquirer";
import Options, { type Option } from "../../../Options.js";
import Response, { type MinIOResponse } from "../../../Response.js";
import Command, { MinIOCLIGlobalOptions, type CommandOptions } from "../../../Command.js";

export type BatchType = "replicate" | "keyrotate" | "expire" | "list";
export type SubCommand = "cancel" | "describe" | "generate" | "help" | "list" | "start" | "status";

export default class Batch {
  private constructor() {}

  public static init = (): Batch => new Batch();

  // ------------------------------------------------------------------------------------------------------------------
  private static batch_type_options: Option[] = [
    { value: "expire", label: "Expire" },
    { value: "keyrotate", label: "Key Rotate" },
    { value: "list", label: "List" },
    { value: "replicate", label: "Replicate" },
  ];

  public controller = async (args: string[] = [], opts?: Partial<CommandOptions>): Promise<MinIOResponse> => {
    var [command, ...args] = args;
    const minio_opts: Partial<MinIOCLIGlobalOptions> = { json: !!opts?.json };

    switch (command as SubCommand) {
      case "cancel":
        var [alias, batch_id, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !batch_id) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!batch_id) questions.push({ type: "input", name: "batch_id", message: "Enter a batch id: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.bat) batch_id = answers.batch_id;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Batch.name}`, { alias, batch_id });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                batch_id = "";
              }
            }
          }
        }
        return this.cancel(alias, batch_id, minio_opts);

      case "describe":
        var [alias, batch_id, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !batch_id) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!batch_id) questions.push({ type: "input", name: "batch_id", message: "Enter a batch id: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.batch_id) batch_id = answers.batch_id;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Batch.name}`, { alias, batch_id });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                batch_id = "";
              }
            }
          }
        }
        return this.describe(alias, batch_id, minio_opts);

      case "generate":
        var [alias, batch_type, dest_path, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !batch_type || !dest_path) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!dest_path) questions.push({ type: "input", name: "dest_path", message: "Enter a dest path: " });
            if (!batch_type) {
              questions.push({
                type: "list",
                name: "batch_type",
                message: "Enter a batch type: ",
                choices: Options.flatten(Batch.batch_type_options, "label"),
              });
            }
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.dest_path) dest_path = answers.dest_path;
            if (answers.batch_type) batch_type = Options.find(answers.batch_type, Batch.batch_type_options, "label")?.value.toString() || "";
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Batch.name}`, { alias, batch_type, dest_path });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                dest_path = "";
                batch_type = "";
              }
            }
          }
        }
        return this.generate(alias, batch_type as BatchType, dest_path, minio_opts);

      case "help":
        return { ...Response.ok, msg: "Minio BATCH help", data: Batch.controllerHelp() };

      case "list":
        var [alias, ..._] = args;
        if (!opts?.auto) {
          while (!alias) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Batch.name}`, { alias });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
              }
            }
          }
        }
        return this.list(alias, minio_opts);

      case "start":
        var [alias, src_path, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !src_path) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!src_path) questions.push({ type: "input", name: "src_path", message: "Enter a src path: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.src_path) src_path = answers.src_path;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Batch.name}`, { alias, src_path });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                src_path = "";
              }
            }
          }
        }
        return this.start(alias, src_path, minio_opts);

      case "status":
        var [alias, batch_id, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !batch_id) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!batch_id) questions.push({ type: "input", name: "batch_id", message: "Enter a batch id: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.batch_id) batch_id = answers.batch_id;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Batch.name}`, { alias, batch_id });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                batch_id = "";
              }
            }
          }
        }
        return this.start(alias, batch_id, minio_opts);

      default:
        return { ...Response.bad, msg: `Unknown batch subcommand: ${command}\nFor more information run the subcommand 'help'` };
    }
  };

  private static controllerHelp = (): string => {
    var msg = "Subcommands:\n";
    msg += `\tcancel:\n\t\tdescription: \n\t\targs: \n\t\treturns: \n`;
    msg += `\tdescribe:\n\t\tdescription: \n\t\targs: \n\t\treturns: \n`;
    msg += `\tgenerate:\n\t\tdescription: \n\t\targs: \n\t\treturns: \n`;
    msg += `\tlist:\n\t\tdescription: \n\t\targs: \n\t\treturns: \n`;
    msg += `\tstart:\n\t\tdescription: \n\t\targs: \n\t\treturns: \n`;
    msg += `\tstatus:\n\t\tdescription: \n\t\targs: \n\t\treturns: \n`;
    return msg;
  };

  private static name = "Batch";

  // ------------------------------------------------------------------------------------------------------------------
  public cancel = async (alias: string, batch_id: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !batch_id) return Response.missingValuesError(["alias", "batch_id"]);
    const cmd = `batch cancel ${alias} ${batch_id}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public describe = async (alias: string, batch_id: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !batch_id) return Response.missingValuesError(["alias", "batch_id"]);
    const cmd = `batch describe ${alias} ${batch_id}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public generate = async (
    alias: string,
    batch_type: BatchType,
    dest_path?: string,
    opts?: Partial<MinIOCLIGlobalOptions>
  ): Promise<MinIOResponse> => {
    if (!alias || !batch_type) return Response.missingValuesError(["alias", "batch_type"]);
    var cmd = `batch generate ${alias} ${batch_type}`;
    if (dest_path) cmd = `${cmd} > ${dest_path}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public list = async (alias: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias) return Response.missingValuesError(["alias"]);
    const cmd = `batch list ${alias}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public start = async (alias: string, src_path: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !src_path) return Response.missingValuesError(["alias", "src_path"]);
    const cmd = `batch start ${alias} ${src_path}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public status = async (alias: string, batch_id: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !batch_id) return Response.missingValuesError(["alias", "batch_id"]);
    const cmd = `alias status ${alias} "${batch_id}"`;
    return await Command.executeMinIO(cmd, opts);
  };

  public value = () => ({});
}
