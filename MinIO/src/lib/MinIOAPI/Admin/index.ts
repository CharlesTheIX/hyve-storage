import User from "./lib/User.js";
import Alias from "./lib/Alias.js";
import Group from "./lib/Group.js";
import MinIO from "../../MinIO/index.js";
import { MinIOCLIGlobalOptions } from "../../Command.js";

export default class MinIOAdminApi {
  private _user: User;
  private _alias: Alias;
  private _group: Group;
  private _minio: MinIO;
  private _opts: Partial<MinIOCLIGlobalOptions>;

  private constructor(alias: string, minio: MinIO, opts?: Partial<MinIOCLIGlobalOptions>) {
    this._minio = minio;
    this._opts = opts || { json: true };
    this._user = User.init(alias, this._minio, this._opts);
    this._alias = Alias.init(alias, this._minio, this._opts);
    this._group = Group.init(alias, this._minio, this._opts);
  }

  public static init = async (
    alias: string,
    endpoint: string,
    port: number | string,
    access_key: string,
    secret_key: string,
    opts?: Partial<MinIOCLIGlobalOptions>
  ): Promise<MinIOAdminApi> => {
    const minio = MinIO.init();
    const alias_res = await minio.core.alias.set(alias, `${endpoint}:${port}`, access_key, secret_key);
    if (alias_res.err) throw new Error(alias_res.msg);
    return new MinIOAdminApi(alias, minio, opts);
  };

  // ------------------------------------------------------------------------------------------------------------------
  public get alias() {
    return this._alias;
  }

  public get group() {
    return this._group;
  }

  public get minio() {
    return this._minio;
  }

  public get opts() {
    return this._opts;
  }
  public get user() {
    return this._user;
  }

  // ------------------------------------------------------------------------------------------------------------------
  public value = () => ({ minio: this._minio, opts: this._opts, alias: this._alias.value(), user: this._user.value(), group: this._group.value() });
}
