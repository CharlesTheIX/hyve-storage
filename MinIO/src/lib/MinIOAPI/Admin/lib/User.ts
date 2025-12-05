import MinIO from "../../../MinIO/index.js";
import { MinIOResponse } from "../../../Response.js";
import { MinIOCLIGlobalOptions } from "../../../Command.js";

type Res = Promise<MinIOResponse>;

export default class User {
  private _minio: MinIO;
  private _alias: string;
  private _opts: Partial<MinIOCLIGlobalOptions>;

  private constructor(alias: string, minio: MinIO, opts?: Partial<MinIOCLIGlobalOptions>) {
    this._alias = alias;
    this._minio = minio;
    this._opts = opts || { json: true };
  }

  public static init = (alias: string, minio: MinIO, opts?: Partial<MinIOCLIGlobalOptions>): User => new User(alias, minio, opts);

  // ------------------------------------------------------------------------------------------------------------------
  public add = async (username: string, password: string, alias?: string): Res => {
    return await this._minio.admin.user.add(alias || this._alias, username, password, this._opts);
  };

  public disable = async (username: string, alias?: string): Res => await this._minio.admin.user.disable(alias || this._alias, username, this._opts);

  public enable = async (username: string, alias?: string): Res => await this._minio.admin.user.enable(alias || this._alias, username, this._opts);

  public info = async (username: string, alias?: string): Res => await this._minio.admin.user.info(alias || this._alias, username, this._opts);

  public list = async (alias?: string): Res => await this._minio.admin.user.list(alias || this._alias, this._opts);

  public remove = async (username: string, alias?: string): Res => await this._minio.admin.user.remove(alias || this._alias, username, this._opts);

  // public stsInfo = async (sts_key: string, alias?: string, policy?: boolean): Res => await this._minio.admin.user.sts_info(alias || this._alias, sts_key, policy, this._opts);

  public value = () => ({ alias: this._alias, minio: this._minio, opts: this._opts });
}
