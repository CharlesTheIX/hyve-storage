import Cors from "./lib/Cors.js";
import Alias from "./lib/Alias.js";
import Batch from "./lib/Batch.js";
import Bucket from "./lib/Bucket.js";
import Object from "./lib/Object.js";

export default class Core {
  private _cors: Cors;
  private _alias: Alias;
  private _batch: Batch;
  private _bucket: Bucket;
  private _object: Object;

  private constructor() {
    this._cors = Cors.init();
    this._alias = Alias.init();
    this._batch = Batch.init();
    this._bucket = Bucket.init();
    this._object = Object.init();
  }

  public static init = (): Core => new Core();

  // ------------------------------------------------------------------------------------------------------------------
  public get alias() {
    return this._alias;
  }

  public get batch() {
    return this._batch;
  }

  public get bucket() {
    return this._bucket;
  }

  public get cors() {
    return this._cors;
  }

  public get object() {
    return this._object;
  }

  // ------------------------------------------------------------------------------------------------------------------
  public value = () => ({
    cors: this._cors.value(),
    alias: this._alias.value(),
    batch: this._batch.value(),
    bucket: this._bucket.value(),
    object: this._object.value(),
  });
}
