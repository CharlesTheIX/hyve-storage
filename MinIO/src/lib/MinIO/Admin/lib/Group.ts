import inquirer from "inquirer";
import Response, { type MinIOResponse } from "../../../Response.js";
import Command, { MinIOCLIGlobalOptions, type CommandOptions } from "../../../Command.js";

export type SubCommand = "add" | "add_user" | "disable" | "enable" | "help" | "info" | "list" | "remove" | "remove_user";

export default class Group {
  private constructor() {}

  public static init = (): Group => new Group();

  // ------------------------------------------------------------------------------------------------------------------
  public controller = async (args: string[] = [], opts?: Partial<CommandOptions>): Promise<MinIOResponse> => {
    var [command, ...args] = args;
    const minio_opts: Partial<MinIOCLIGlobalOptions> = { json: !!opts?.json };

    switch (command as SubCommand) {
      case "add":
        var [alias, group, ...usernames] = args;
        if (!opts?.auto) {
          while (!alias || !group || !usernames || usernames.length === 0) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!group) questions.push({ type: "input", name: "group", message: "Enter a group: " });
            if (!usernames || usernames.length === 0)
              questions.push({ type: "input", name: "usernames", message: "Enter usernames (separated by spaces): " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.group) group = answers.group;
            if (answers.usernames) usernames = answers.usernames.split(" ");
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Group.name}`, { alias, group, usernames });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                group = "";
                usernames = [];
              }
            }
          }
        }
        return this.add(alias, group, usernames, minio_opts);

      case "add_user":
        var [alias, group, username, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !group || !username) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!group) questions.push({ type: "input", name: "group", message: "Enter a group: " });
            if (!username) questions.push({ type: "input", name: "username", message: "Enter a username: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.group) group = answers.group;
            if (answers.username) username = answers.username;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Group.name}`, { alias, group, username });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                group = "";
                username = "";
              }
            }
          }
        }
        return this.addUser(alias, group, username, minio_opts);

      case "disable":
        var [alias, group, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !group) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!group) questions.push({ type: "input", name: "group", message: "Enter a group: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.group) group = answers.group;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Group.name}`, { alias, group });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                group = "";
              }
            }
          }
        }
        return this.disable(alias, group, minio_opts);

      case "enable":
        var [alias, group, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !group) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!group) questions.push({ type: "input", name: "group", message: "Enter a group: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.group) group = answers.group;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Group.name}`, { alias, group });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                group = "";
              }
            }
          }
        }
        return this.enable(alias, group, minio_opts);

      case "info":
        var [alias, group, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !group) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!group) questions.push({ type: "input", name: "group", message: "Enter a group: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.group) group = answers.group;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Group.name}`, { alias, group });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                group = "";
              }
            }
          }
        }
        return this.info(alias, group, minio_opts);

      case "list":
        var [alias, ..._] = args;
        if (!opts?.auto) {
          while (!alias) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Group.name}`, { alias });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) alias = "";
            }
          }
        }
        return this.list(alias, minio_opts);

      case "remove":
        var [alias, group, ...usernames] = args;
        if (!opts?.auto) {
          while (!alias || !group) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!group) questions.push({ type: "input", name: "group", message: "Enter a group: " });
            if (!usernames) questions.push({ type: "input", name: "usernames", message: "Enter usernames (separated by spaces): " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.group) group = answers.group;
            if (answers.usernames) usernames = answers.usernames.split(" ");
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Group.name}`, { alias, group });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                group = "";
                usernames = [];
              }
            }
          }
        }
        return this.remove(alias, group, usernames, minio_opts);

      case "remove_user":
        var [alias, group, username, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !group) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!group) questions.push({ type: "input", name: "group", message: "Enter a group: " });
            if (!username) questions.push({ type: "input", name: "username", message: "Enter a username: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.group) group = answers.group;
            if (answers.username) username = answers.username;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Group.name}`, { alias, group, username });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                group = "";
                username = "";
              }
            }
          }
        }
        return this.removeUser(alias, group, username, minio_opts);

      case "help":
      default:
        return { ...Response.not_found, msg: `Unknown group subcommand: ${command}\nMinIO group help:`, data: Group.controllerHelp() };
    }
  };

  //TODO
  private static controllerHelp = (): string => {
    var msg = "Subcommands:\n";
    msg += `\texport:\n\t\tdescription: Returns the data from the target <alias> in JSON format\n\t\targs: <alias>\n\t\treturns: JSON\n`;
    msg += `\timport:\n\t\tdescription: Create an alias record with the key <alias> using the JSON file located at <file_path>\n\t\targs: <alias> <file_path>\n\t\treturns: null\n`;
    msg += `\tlist:\n\t\tdescription: Returns a list of available aliases\n\t\treturns: string\n`;
    msg += `\tremove:\n\t\tdescription: Deletes an alias record with the key <alias>\n\t\targs: <alias>\n\t\treturns: null\n`;
    msg += `\tset:\n\t\tdescription: Create an alias record with the following data: alias <alias>: { "url": <uri>, "accessKey": <user>, "secretKey": <password> }\n\t\targs: <alias> <uri> <user> <password>\n\t\treturns: null\n`;
    return msg;
  };

  private static name = "Group";

  // ------------------------------------------------------------------------------------------------------------------
  public add = async (alias: string, group: string, usernames: string[], opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !group || !usernames) return Response.missingValuesError(["alias", "group", "usernames"]);
    const cmd = `admin group add ${alias} ${group} ${usernames.join(" ")}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public addUser = async (alias: string, group: string, username: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !group || !username) return Response.missingValuesError(["alias", "group", "username"]);
    const cmd = `admin group add ${alias} ${group} ${username}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public disable = async (alias: string, group: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !group) return Response.missingValuesError(["alias", "group"]);
    const cmd = `admin group disable ${alias} ${group}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public enable = async (alias: string, group: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !group) return Response.missingValuesError(["alias", "group"]);
    const cmd = `admin group enable ${alias} ${group}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public info = async (alias: string, group: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !group) return Response.missingValuesError(["alias", "group"]);
    const cmd = `admin group info ${alias} ${group}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public list = async (alias: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias) return Response.missingValuesError(["alias"]);
    const cmd = `admin group ls ${alias}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public remove = async (alias: string, group: string, usernames?: string[], opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !group) return Response.missingValuesError(["alias", "group"]);
    var cmd = `admin group rm ${alias} ${group}`;
    if (usernames && usernames.length > 0) cmd = `${cmd} ${usernames.join(" ")}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public removeUser = async (alias: string, group: string, username: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !group || !username) return Response.missingValuesError(["alias", "group", "username"]);
    const cmd = `admin group rm ${alias} ${group} ${username}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public value = () => ({});
}
