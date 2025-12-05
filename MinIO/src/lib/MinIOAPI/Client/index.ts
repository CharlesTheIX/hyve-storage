import { Client } from "minio";
import Bucket from "./lib/Bucket.js";
import Object from "./lib/Object.js";

export default class MinIOClientApi {
  private _bucket: Bucket;
  private _client: Client;
  private _object: Object;
  private _region: string;

  private constructor(
    endpoint: string,
    port: number | string,
    access_key: string,
    secret_key: string,
    use_ssl: boolean = false,
    region: string = "us-east-1"
  ) {
    this._region = region;
    this._client = new Client({ useSSL: use_ssl, port: Number(port), endPoint: endpoint, accessKey: access_key, secretKey: secret_key });
    this._bucket = Bucket.init(this._client);
    this._object = Object.init(this._client, this._bucket);
  }

  public static init = (
    endpoint: string,
    port: number | string,
    access_key: string,
    secret_key: string,
    use_ssl?: boolean,
    region?: string
  ): MinIOClientApi => {
    return new MinIOClientApi(endpoint, port, access_key, secret_key, use_ssl, region);
  };

  // ------------------------------------------------------------------------------------------------------------------
  public get bucket() {
    return this._bucket;
  }

  public get client() {
    return this._client;
  }

  public get object() {
    return this._object;
  }

  public get region() {
    return this._region;
  }

  // ------------------------------------------------------------------------------------------------------------------
  public value = () => ({ client: this._client, region: this._region, bucket: this._bucket.value(), object: this._object.value() });
}
