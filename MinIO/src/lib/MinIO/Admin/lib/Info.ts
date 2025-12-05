import inquirer from "inquirer";
import Response, { type MinIOResponse } from "../../../Response.js";
import Command, { MinIOCLIGlobalOptions, type CommandOptions } from "../../../Command.js";

export type SubCommand = "get" | "help";

export default class Info {
  private constructor() {}

  public static init = (): Info => new Info();

  // ------------------------------------------------------------------------------------------------------------------
  public controller = async (args: string[] = [], opts?: Partial<CommandOptions>): Promise<MinIOResponse> => {
    var [command, ...args] = args;
    const minio_opts: Partial<MinIOCLIGlobalOptions> = { json: !!opts?.json };

    switch (command as SubCommand) {
      case "get":
        var [alias, ..._] = args;
        if (!opts?.auto) {
          while (!alias) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Info.name}`, { alias });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) alias = "";
            }
          }
        }
        return this.get(alias, minio_opts);

      case "help":
      default:
        return { ...Response.not_found, msg: `Unknown info subcommand: ${command}\nMinIO info help:`, data: Info.controllerHelp() };
    }
  };

  //TODO
  private static controllerHelp = (): string => {
    var msg = "Subcommands:\n";
    msg += `\tset:\n\t\tdescription: Create an alias record with the following data: alias <alias>: { "url": <uri>, "accessKey": <user>, "secretKey": <password> }\n\t\targs: <alias> <uri> <user> <password>\n\t\treturns: null\n`;
    return msg;
  };

  private static name = "Info";

  // ------------------------------------------------------------------------------------------------------------------
  public get = async (alias: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias) return Response.missingValuesError(["alias"]);
    const cmd = `admin info ${alias}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public value = () => ({});
}
