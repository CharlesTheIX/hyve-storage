import inquirer from "inquirer";
import Response, { type MinIOResponse } from "../../../Response.js";
import Command, { MinIOCLIGlobalOptions, type CommandOptions } from "../../../Command.js";

export type SubCommand = "export" | "help" | "import" | "list" | "remove" | "set";

export default class Alias {
  private constructor() {}

  public static init = (): Alias => new Alias();

  // ------------------------------------------------------------------------------------------------------------------
  public controller = async (args: string[] = [], opts?: Partial<CommandOptions>): Promise<MinIOResponse> => {
    var [command, ...args] = args;
    const minio_opts: Partial<MinIOCLIGlobalOptions> = { json: !!opts?.json };

    switch (command as SubCommand) {
      case "export":
        var [alias, dest_path, ..._] = args;
        if (!opts?.auto) {
          while (!alias) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!dest_path) questions.push({ type: "input", name: "dest_path", message: "Enter a destination path: ", default: "" });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.dest_path) dest_path = answers.dest_path;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Alias.name}`, { alias, dest_path });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                dest_path = "";
              }
            }
          }
        }
        return this.export(alias, dest_path, minio_opts);

      case "help":
        return { ...Response.ok, msg: "Minio ALIAS help", data: Alias.controllerHelp() };

      case "import":
        var [alias, file_path, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !file_path) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!file_path) questions.push({ type: "input", name: "file_path", message: "Enter a file path: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.file_path) file_path = answers.file_path;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Alias.name}`, { alias, file_path });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                file_path = "";
              }
            }
          }
        }
        return this.import(alias, file_path, minio_opts);

      case "list":
        return this.list(minio_opts);

      case "remove":
        var [alias, ..._] = args;
        if (!opts?.auto) {
          while (!alias) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Alias.name}`, { alias });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) alias = "";
            }
          }
        }
        return this.remove(alias, minio_opts);

      case "set":
        var [alias, uri, user, password, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !uri || !user || !password) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!uri) questions.push({ type: "input", name: "uri", message: "Enter a uri: " });
            if (!user) questions.push({ type: "input", name: "user", message: "Enter a user: " });
            if (!password) questions.push({ type: "password", name: "password", message: "Enter a password: ", mask: "*" });
            const answers = await inquirer.prompt(questions);
            if (answers.uri) uri = answers.uri;
            if (answers.user) user = answers.user;
            if (answers.alias) alias = answers.alias;
            if (answers.password) password = answers.password;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Alias.name}`, { alias, uri, user, password });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                uri = "";
                user = "";
                alias = "";
                password = "";
              }
            }
          }
        }
        return this.set(alias, uri, user, password, minio_opts);

      default:
        return { ...Response.not_found, msg: `Unknown alias subcommand: ${command}\nFor more information run the subcommand 'help'` };
    }
  };

  private static controllerHelp = (): string => {
    var msg = "Subcommands:\n";
    msg += `\texport:\n\t\tdescription: Returns the data from the target <alias> in JSON format\n\t\targs: <alias>\n\t\treturns: JSON\n`;
    msg += `\timport:\n\t\tdescription: Create an alias record with the key <alias> using the JSON file located at <file_path>\n\t\targs: <alias> <file_path>\n\t\treturns: null\n`;
    msg += `\tlist:\n\t\tdescription: Returns a list of available aliases\n\t\treturns: string\n`;
    msg += `\tremove:\n\t\tdescription: Deletes an alias record with the key <alias>\n\t\targs: <alias>\n\t\treturns: null\n`;
    msg += `\tset:\n\t\tdescription: Create an alias record with the following data: alias <alias>: { "url": <uri>, "accessKey": <user>, "secretKey": <password> }\n\t\targs: <alias> <uri> <user> <password>\n\t\treturns: null\n`;
    return msg;
  };

  private static name = "Alias";

  // ------------------------------------------------------------------------------------------------------------------
  public export = async (alias: string, dest_path?: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias) return Response.missingValuesError(["alias"]);
    var cmd = `alias export ${alias}`;
    if (dest_path) cmd = `${cmd} > ${dest_path}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public import = async (alias: string, file_path: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !file_path) return Response.missingValuesError(["alias", "file_path"]);
    const cmd = `alias import ${alias} ${file_path}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public list = async (opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    const cmd = `alias list`;
    return await Command.executeMinIO(cmd, opts);
  };

  public remove = async (alias: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias) return Response.missingValuesError(["alias"]);
    const cmd = `alias remove ${alias}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public set = async (alias: string, uri: string, user: string, password: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !uri || !user || !password) return Response.missingValuesError(["alias", "uri", "user", "password"]);
    const cmd = `alias set ${alias} ${uri} ${user} ${password}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public value = () => ({});
}
