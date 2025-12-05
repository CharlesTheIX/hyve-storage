import inquirer from "inquirer";
import Response, { type MinIOResponse } from "../../../Response.js";
import Command, { MinIOCLIGlobalOptions, type CommandOptions } from "../../../Command.js";

export type SubCommand = "add" | "disable" | "enable" | "help" | "info" | "list" | "remove"; //| "sts_info";

export default class User {
  private constructor() {}

  public static init = (): User => new User();

  // ------------------------------------------------------------------------------------------------------------------
  public controller = async (args: string[] = [], opts?: Partial<CommandOptions>): Promise<MinIOResponse> => {
    var [command, ...args] = args;
    const minio_opts: Partial<MinIOCLIGlobalOptions> = { json: !!opts?.json };

    switch (command as SubCommand) {
      case "add":
        var [alias, username, password, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !username || !password) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!username) questions.push({ type: "input", name: "username", message: "Enter a username: " });
            if (!password) questions.push({ type: "password", name: "password", message: "Enter a password: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.username) username = answers.username;
            if (answers.password) password = answers.password;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${User.name}`, { alias, username, password });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                username = "";
                password = "";
              }
            }
          }
        }
        return this.add(alias, username, password, minio_opts);

      case "disable":
        var [alias, username, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !username) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!username) questions.push({ type: "input", name: "username", message: "Enter a username: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.username) username = answers.username;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${User.name}`, { alias, username });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                username = "";
              }
            }
          }
        }
        return this.disable(alias, username, minio_opts);

      case "enable":
        var [alias, username, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !username) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!username) questions.push({ type: "input", name: "username", message: "Enter a username: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.username) username = answers.username;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${User.name}`, { alias, username });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                username = "";
              }
            }
          }
        }
        return this.enable(alias, username, minio_opts);

      case "info":
        var [alias, username, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !username) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!username) questions.push({ type: "input", name: "username", message: "Enter a username: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.username) username = answers.username;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${User.name}`, { alias, username });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                username = "";
              }
            }
          }
        }
        return this.info(alias, username, minio_opts);

      case "list":
        var [alias, ..._] = args;
        if (!opts?.auto) {
          while (!alias) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${User.name}`, { alias });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) alias = "";
            }
          }
        }
        return this.list(alias, minio_opts);

      case "remove":
        var [alias, username, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !username) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!username) questions.push({ type: "input", name: "username", message: "Enter a username: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.username) username = answers.username;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${User.name}`, { alias, username });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                username = "";
              }
            }
          }
        }
        return this.remove(alias, username, minio_opts);

      // case "sts_info":
      //   var [alias, username, ..._] = args;
      //   var policy = args.includes("--policy", 2) || undefined;
      //   if (!opts?.auto) {
      //     while (!alias || !username) {
      //       const questions: any = [];
      //       if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
      //       if (!username) questions.push({ type: "input", name: "username", message: "Enter a username: " });
      //       if (policy === undefined) questions.push({ type: "confirm", name: "policy", message: "Get policy json?", default: false });
      //       const answers = await inquirer.prompt(questions);
      //       if (answers.alias) alias = answers.alias;
      //       if (answers.username) username = answers.username;
      //       if (policy === undefined) policy = answers.policy;
      //       if (opts?.confirm) {
      //         const message = Command.confirmationMessage(`${command} ${User.name}`, { alias, username, policy });
      //         const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
      //         if (!confirmation.p) {
      //           alias = "";
      //           username = "";
      //           policy = undefined;
      //         }
      //       }
      //     }
      //   }
      //   return this.remove(alias, username, minio_opts);

      case "help":
      default:
        return { ...Response.not_found, msg: `Unknown user subcommand: ${command}\nMinIO user help:`, data: User.controllerHelp() };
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

  private static name = "User";

  // ------------------------------------------------------------------------------------------------------------------
  public add = async (alias: string, username: string, password: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !username || !password) return Response.missingValuesError(["alias", "username", "password"]);
    //TODO: add some password and username validation here
    var cmd = `admin user add ${alias} ${username} ${password}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public disable = async (alias: string, username: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !username) return Response.missingValuesError(["alias", "username"]);
    const cmd = `admin user disable ${alias} ${username}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public enable = async (alias: string, username: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !username) return Response.missingValuesError(["alias", "username"]);
    const cmd = `admin user enable ${alias} ${username}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public info = async (alias: string, username: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !username) return Response.missingValuesError(["alias", "username"]);
    const cmd = `admin user info ${alias} ${username}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public list = async (alias: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias) return Response.missingValuesError(["alias"]);
    const cmd = `admin user ls ${alias}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public remove = async (alias: string, username: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !username) return Response.missingValuesError(["alias", "username"]);
    const cmd = `admin user rm ${alias} ${username}`;
    return await Command.executeMinIO(cmd, opts);
  };

  // public sts_info = async (alias: string, sts_key: string, policy?: boolean, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
  //   if (!alias || !sts_key) return Response.missingValuesError(["alias", "sts_key"]);
  //   var cmd = `admin user sts info`;
  //   if (policy) cmd = `${cmd} --policy`;
  //   cmd = `${cmd} ${alias} ${sts_key}`;
  //   return await Command.executeMinIO(cmd, opts);
  // };

  public value = () => ({});
}
