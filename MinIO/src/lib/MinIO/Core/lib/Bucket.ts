import inquirer from "inquirer";
import Response, { type MinIOResponse } from "../../../Response.js";
import Command, { MinIOCLIGlobalOptions, type CommandOptions } from "../../../Command.js";

export type SubCommand = "disk_usage" | "help" | "list" | "make";

export default class Bucket {
  private constructor() {}

  public static init = (): Bucket => new Bucket();

  // ------------------------------------------------------------------------------------------------------------------
  public controller = async (args: string[] = [], opts?: Partial<CommandOptions>): Promise<MinIOResponse> => {
    var [command, ...args] = args;
    const minio_opts: Partial<MinIOCLIGlobalOptions> = { json: !!opts?.json };

    switch (command as SubCommand) {
      case "disk_usage":
        var [alias, bucket_name, ..._] = args;
        if (!opts?.auto) {
          while (!alias || !bucket_name) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!bucket_name) questions.push({ type: "input", name: "bucket_name", message: "Enter a bucket name: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.bucket_name) bucket_name = answers.bucket_name;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Bucket.name}`, { alias, bucket_name });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                bucket_name = "";
              }
            }
          }
        }
        return this.diskUsage(alias, bucket_name, minio_opts);

      case "help":
        return { ...Response.ok, msg: "Minio BUCKET help", data: Bucket.controllerHelp() };

      case "list":
        var [alias, ..._] = args;
        if (!opts?.auto) {
          while (!alias) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Bucket.name}`, { alias });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) alias = "";
            }
          }
        }
        return this.list(alias, minio_opts);

      case "make":
        var [alias, bucket_name, ..._] = args;
        var with_lock = args.includes("--with-lock", 2) || undefined;
        var ignore_existing = args.includes("--ignore-existing", 2) || undefined;
        var with_versioning = args.includes("--with-versioning", 2) || undefined;
        if (!opts?.auto) {
          while (!alias || !bucket_name) {
            const questions: any = [];
            if (!alias) questions.push({ type: "input", name: "alias", message: "Enter an alias: " });
            if (!bucket_name) questions.push({ type: "input", name: "bucket_name", message: "Enter a bucket name: " });
            if (with_lock === undefined) questions.push({ type: "confirm", name: "with_lock", message: "Apply locking?", default: false });
            if (with_versioning === undefined) {
              questions.push({
                default: false,
                type: "confirm",
                name: "with_versioning",
                message: "Apply versioning?",
              });
            }
            if (ignore_existing === undefined)
              questions.push({ type: "confirm", name: "ignore_existing", message: "Ignore existing?", default: false });
            const answers = await inquirer.prompt(questions);
            if (answers.alias) alias = answers.alias;
            if (answers.bucket_name) bucket_name = answers.bucket_name;
            if (with_lock === undefined) with_lock = answers.with_lock;
            if (with_versioning === undefined) with_versioning = answers.with_versioning;
            if (ignore_existing === undefined) ignore_existing = answers.ignore_existing;
            if (opts?.confirm) {
              const message = Command.confirmationMessage(`${command} ${Bucket.name}`, {
                alias,
                bucket_name,
                with_lock,
                with_versioning,
                ignore_existing,
              });
              const confirmation = await inquirer.prompt([{ type: "confirm", name: "p", message, default: false }]);
              if (!confirmation.p) {
                alias = "";
                bucket_name = "";
                with_lock = undefined;
                with_versioning = undefined;
                ignore_existing = undefined;
              }
            }
          }
        }
        return this.make(alias, bucket_name, ignore_existing, with_lock, with_versioning, minio_opts);

      default:
        return { ...Response.bad, msg: `Unknown bucket subcommand: ${command}\nFor more information run the subcommand 'help'` };
    }
  };

  private static controllerHelp = (): string => {
    var msg = "Subcommands:\n";
    msg += `\tdisk_usage:\n\t\tdescription: Returns the dis usage and the object count for the target bucket <bucket_name> within the alias <alias>\n\t\targs: <alias> <bucket_name>\n\t\treturns: string\n`;
    msg += `\tlist:\n\t\tdescription: Returns a list of available buckets for the target <alias>\n\t\targs: <alias>\n\t\treturns: string\n`;
    msg += `\tmake:\n\t\tdescription: Creates a new bucket named <bucket_name> within the alias <alias>. Adding the flag [--with-lock] will enable object lock for the bucket. Adding the flag [--with-versioning] will enable versioning for the bucket. Adding the flag [--ignore-existing] will not overwrite the bucket if already exists but will not throw an error\n\t\targs: <alias> <bucket_name> [--with-lock | -- with-versioning | --ignore-existing]\n\t\treturns: null\n`;
    return msg;
  };

  private static name = "Bucket";

  // ------------------------------------------------------------------------------------------------------------------
  public diskUsage = async (alias: string, bucket_name: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias || !bucket_name) return Response.missingValuesError(["alias", "bucket_name"]);
    const cmd = `du ${alias}/${bucket_name}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public list = async (alias: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    if (!alias) return Response.missingValuesError(["alias"]);
    const cmd = `ls ${alias}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public make = async (
    alias: string,
    bucket_name: string,
    ignore_existing?: boolean,
    with_lock?: boolean,
    with_versioning?: boolean,
    opts?: Partial<MinIOCLIGlobalOptions>
  ): Promise<MinIOResponse> => {
    if (!alias || !bucket_name) return Response.missingValuesError(["alias", "bucket_name"]);
    var cmd = `mb`;
    if (with_lock) cmd = `${cmd} --with-lock`;
    if (ignore_existing) cmd = `${cmd} --ignore-existing`;
    if (with_versioning) cmd = `${cmd} --with-versioning`;
    cmd = `${cmd} ${alias}/${bucket_name}`;
    return await Command.executeMinIO(cmd, opts);
  };

  public value = () => ({});
}
