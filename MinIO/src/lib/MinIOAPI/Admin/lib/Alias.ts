import MinIO from "../../../MinIO/index.js";
import { MinIOResponse } from "../../../Response.js";
import { MinIOCLIGlobalOptions } from "../../../Command.js";

type Res = Promise<MinIOResponse>;

export default class Alias {
  private _minio: MinIO;
  private _alias: string;
  private _opts: Partial<MinIOCLIGlobalOptions>;

  private constructor(alias: string, minio: MinIO, opts?: Partial<MinIOCLIGlobalOptions>) {
    this._alias = alias;
    this._minio = minio;
    this._opts = opts || { json: true };
  }

  public static init = (alias: string, minio: MinIO, opts?: Partial<MinIOCLIGlobalOptions>): Alias => new Alias(alias, minio, opts);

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
  public export = async (alias?: string, dest_path?: string): Res => await this._minio.core.alias.export(alias || this._alias, dest_path, this._opts);

  public import = async (alias: string, file_path: string): Res => await this._minio.core.alias.import(alias, file_path, this._opts);

  public list = async (): Res => await this._minio.core.alias.list(this._opts);

  public remove = async (alias?: string): Res => await this._minio.core.alias.remove(alias || this._alias, this._opts);

  public set = async (alias: string, endpoint: string, port: number | string, access_key: string, secret_key: string): Res => {
    return await this._minio.core.alias.set(alias, `${endpoint}:${port}`, access_key, secret_key, this._opts);
  };

  public value = () => ({ alias: this._alias, minio: this._minio, opts: this._opts });
}
