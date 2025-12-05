import MinIO from "../../../MinIO/index.js";
import { MinIOResponse } from "../../../Response.js";
import { MinIOCLIGlobalOptions } from "../../../Command.js";

type Res = Promise<MinIOResponse>;

export default class Group {
  private _minio: MinIO;
  private _alias: string;
  private _opts: Partial<MinIOCLIGlobalOptions>;

  private constructor(alias: string, minio: MinIO, opts?: Partial<MinIOCLIGlobalOptions>) {
    this._alias = alias;
    this._minio = minio;
    this._opts = opts || { json: true };
  }

  public static init = (alias: string, minio: MinIO, opts?: Partial<MinIOCLIGlobalOptions>): Group => new Group(alias, minio, opts);

  // ------------------------------------------------------------------------------------------------------------------
  public get alias() {
    return this._alias;
  }

  public get minio() {
    return this._minio;
  }

  public get opts() {
    return this._opts;
  }

  // ------------------------------------------------------------------------------------------------------------------
  public add = async (group: string, usernames: string[], alias?: string): Res => {
    return await this._minio.admin.group.add(alias || this._alias, group, usernames, this._opts);
  };

  public addUser = async (group: string, username: string, alias?: string): Res => {
    return await this._minio.admin.group.addUser(alias || this._alias, group, username, this._opts);
  };

  public disable = async (group: string, alias?: string): Res => await this._minio.admin.group.disable(alias || this._alias, group, this._opts);

  public enable = async (group: string, alias?: string): Res => await this._minio.admin.group.enable(alias || this._alias, group, this._opts);

  public info = async (group: string, alias?: string): Res => await this._minio.admin.group.info(alias || this._alias, group, this._opts);

  public list = async (alias?: string): Res => await this._minio.admin.group.list(alias || this._alias, this._opts);

  public remove = async (group: string, alias?: string, usernames?: string[]): Res => {
    return await this._minio.admin.group.remove(alias || this._alias, group, usernames, this._opts);
  };

  public removeUser = async (group: string, username: string, alias?: string): Res => {
    return await this._minio.admin.group.removeUser(alias || this._alias, group, username, this._opts);
  };

  public value = () => ({ alias: this._alias, minio: this._minio, opts: this._opts });
}
