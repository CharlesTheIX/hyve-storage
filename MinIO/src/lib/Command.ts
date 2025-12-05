import { promisify } from "util";
import { exec } from "child_process";
import MinIO from "./MinIO/index.js";
import Validation from "./Validation.js";
import Response, { type MinIOResponse } from "./Response.js";

export type CommandOptions = {
  auto?: boolean;
  json?: boolean;
  confirm?: boolean;
};

export type MinIOCLIGlobalOptions = {
  help: boolean;
  json: boolean;
  debug: boolean;
  quiet: boolean;
  resolve: string;
  dtrace: boolean;
  version: boolean;
  insecure: boolean;
  no_color: boolean;
  config_dir: string;
  custom_header: string;
  disable_pager: boolean;
};

const execAsync = promisify(exec);

export default class Command {
  private constructor() {}

  public static init = (): Command => new Command();

  //-----------------------------------------------------------------------------------------------------------------------------
  public static minioController = async (args: string[] = [], opts?: Partial<CommandOptions>): Promise<void> => {
    var res: MinIOResponse;
    const minio = MinIO.init();

    try {
      var [command, ...args] = args;
      switch (command) {
        // Admin
        case "user":
          res = await minio.admin.user.controller(args, opts);
          break;

        case "group":
          res = await minio.admin.group.controller(args, opts);
          break;

        // Core
        case "alias":
          res = await minio.core.alias.controller(args, opts);
          break;

        case "bulk":
          res = await minio.core.batch.controller(args, opts);
          break;

        case "bucket":
          res = await minio.core.bucket.controller(args, opts);
          break;

        case "cors":
          res = await minio.core.cors.controller(args, opts);
          break;

        case "object":
          res = await minio.core.object.controller(args, opts);
          break;

        case "help":
        default:
          res = { ...Response.bad, msg: `Unknown command: ${command}`, data: Command.minio_controller_help };
          break;
      }
    } catch (err: any) {
      res = Response.errorFromErr(err);
    }

    return Response.log(res);
  };

  public static minio_controller_details = {
    description: "Run commands within the MinIO controller based on given args",
    argument: {
      arg: "[args...]",
      desc: "MinIO arguments",
    },
  };

  //TODO
  private static minio_controller_help = "";

  //-----------------------------------------------------------------------------------------------------------------------------
  public static confirmationMessage = (config_name: string, args: { [key: string]: any }): string => {
    var msg = `${config_name} configuration:\n\n`;
    Object.keys(args).forEach((k) => (msg += `${k}: ${args[k]}\n`));
    msg += "\nPlease confirm if this configuration is correct: ";
    return msg;
  };

  private static execute = async (command: string, json?: boolean): Promise<MinIOResponse> => {
    try {
      const { stdout, stderr } = await execAsync(`${command}`);
      if (stderr) throw new Error(`Command execution error`);
      if (json) {
        const lines = stdout.trim().split(/\r?\n/).filter(Boolean);
        const data = lines
          .map((line) => {
            const v = Validation.parseJSON(line);
            if (v.err) return null;
            return v.data;
          })
          .filter(Boolean);
        return { ...Response.ok, msg: `Command executed`, data };
      }
      return { ...Response.ok, msg: `Command executed`, data: stdout.trim() };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public static executeMinIO = async (command: string, opts?: Partial<MinIOCLIGlobalOptions>): Promise<MinIOResponse> => {
    var cmd: string = "mc";
    var json: boolean = false;
    if (!!opts) {
      //TODO
      Object.keys(opts).forEach((k) => {
        switch (k) {
          case "debug":
            cmd += " --debug";
            break;

          case "help":
            cmd += " --help";
            break;

          case "json":
            if (opts.json) {
              json = true;
              cmd += " --json";
            }
            break;

          case "version":
            cmd += " --version";
            break;

          case "no_color":
          case "quiet":
          case "resolve":
          case "insecure":
          case "disable_pager":
          case "dtrace":
          case "config_dir":
          case "custom_header":
            break;
        }
      });
    }
    return Command.execute(`${cmd} ${command}`, json);
  };

  public static exists = (command: string): boolean => !!command;

  public value = (): {} => ({});
}
