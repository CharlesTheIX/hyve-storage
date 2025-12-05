import User from "./lib/User.js";
import Info from "./lib/Info.js";
import Group from "./lib/Group.js";

export default class Admin {
  private _user: User;
  private _info: Info;
  private _group: Group;

  private constructor() {
    this._user = User.init();
    this._info = Info.init();
    this._group = Group.init();
  }

  public static init = (): Admin => new Admin();

  public get group() {
    return this._group;
  }

  public get info() {
    return this._info;
  }

  public get user() {
    return this._user;
  }

  public value = () => ({ user: this._user.value(), info: this._info.value(), group: this._group.value() });
}
