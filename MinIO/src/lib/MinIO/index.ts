import Core from "./Core/index.js";
import Command from "../Command.js";
import Admin from "./Admin/index.js";
import Response from "../Response.js";

export default class MinIO {
  private _core: Core;
  private _admin: Admin;

  private constructor() {
    if (!Command.exists("mc")) Response.critical("The MinIO ClI tool (mc) is required to make use of this package.");
    this._core = Core.init();
    this._admin = Admin.init();
  }

  public static init = () => new MinIO();

  // ------------------------------------------------------------------------------------------------------------------
  public get admin() {
    return this._admin;
  }

  public get core() {
    return this._core;
  }

  // ------------------------------------------------------------------------------------------------------------------
  public value = () => ({ core: this._core.value(), admin: this._admin.value() });
}
