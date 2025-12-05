import inquirer from "inquirer";
import Response, { type MinIOResponse } from "../../../Response.js";
import Command, { MinIOCLIGlobalOptions, type CommandOptions } from "../../../Command.js";

export type SubCommand = "get" | "help" | "remove" | "set";

export default class Cors {
  private constructor() {}

  public static init = (): Cors => new Cors();

  // ------------------------------------------------------------------------------------------------------------------
  public controller = async (args: string[] = [], opts?: Partial<CommandOptions>): Promise<MinIOResponse> => {
    var [command, ...args] = args;
    const minio_opts: Partial<MinIOCLIGlobalOptions> = { json: !!opts?.json };

    switch (command as SubCommand) {
      case "get":
        var [alias, bucket, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !bucket) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!bucket) questions.push({ type: "input", name: "bucket", message: "Enter a bucket name: ", default: "" });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.bucket) bucket = answers.bucket;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Cors.name}`, { alias, bucket });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                bucket = "";
              }
            }
          }
        }
        return this.get(alias, bucket, minio_opts);

      case "remove":
        var [alias, bucket, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !bucket) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!bucket) questions.push({ type: "input", name: "bucket", message: "Enter a bucket name: ", default: "" });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.bucket) bucket = answers.bucket;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Cors.name}`, { alias, bucket });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                bucket = "";
              }
            }
          }
        }
        return this.remove(alias, bucket, minio_opts);

      case "set":
        var [alias, bucket, file_path, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !bucket || !file_path) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!bucket) questions.push({ type: "input", name: "bucket", message: "Enter a bucket name: " });
            if (!file_path) questions.push({ type: "input", name: "file_path", message: "Enter a file_path: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.bucket) bucket = answers.bucket;
            if (answers.file_path) file_path = answers.file_path;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Cors.name}`, { alias, bucket, file_path });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                bucket = "";
                file_path = "";
              }
            }
          }
        }
        return this.set(alias, bucket, file_path, minio_opts);

      case "help":
        return { ...Response.ok, msg: "Minio CORS help", data: Cors.controllerHelp() };
      default:
        return { ...Response.not_found, msg: `Unknown cors subcommand: ${command}\nFor more information run the subcommand 'help'` };
    }
  };

  //TODO
  private static controllerHelp = (): string => {
    var msg = "Subcommands:\n";
    msg += `\tget:\n\t\tdescription: Returns a list of available aliases\n\t\treturns: string\n`;
    msg += `\tremove:\n\t\tdescription: Deletes an alias record with the key <alias>\n\t\targs: <alias>\n\t\treturns: null\n`;
    msg += `\tset:\n\t\tdescription: Create an alias record with the following data: alias <alias>: { "url": <uri>, "accessKey": <user>, "secretKey": <password> }\n\t\targs: <alias> <uri> <user> <password>\n\t\treturns: null\n`;
    return msg;
  };

  private static name = "Cors";

  // ------------------------------------------------------------------------------------------------------------------
  public get = async (alias: string, bucket: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !bucket) return Response.missingValuesError(["alias", "bucket"]);
    var cmd = `cors get ${alias}/${bucket}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public remove = async (alias: string, bucket: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !bucket) return Response.missingValuesError(["alias", "bucket"]);
    const cmd = `cors remove ${alias}/${bucket}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public set = async (alias: string, bucket: string, file_path: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !bucket || !file_path) return Response.missingValuesError(["alias", "bucket", "file_path"]);
    const cmd = `cors set ${alias}/${bucket} ${file_path}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public value = () => ({});
}
