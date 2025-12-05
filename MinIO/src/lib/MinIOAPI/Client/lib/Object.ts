import fs from "fs";
import Bucket from "./Bucket.js";
import Validation from "../../../Validation.js";
import Response, { MinIOResponse, status } from "../../../Response.js";
import { PreSignRequestParams } from "minio/dist/main/internal/type.js";
import { Client, CopyDestinationOptions, CopySourceOptions, RemoveOptions } from "minio";

type Res = Promise<MinIOResponse>;

export default class Object {
  private _bucket: Bucket;
  private _client: Client;

  private constructor(client: Client, bucket: Bucket) {
    this._bucket = bucket;
    this._client = client;
  }

  public static init = (client: Client, bucket: Bucket): Object => new Object(client, bucket);

  // ------------------------------------------------------------------------------------------------------------------
  public get bucket() {
    return this._bucket;
  }

  public get client() {
    return this._client;
  }

  // ------------------------------------------------------------------------------------------------------------------
  public copy = async (src_bkt_name: string, src_obj_name: string, dest_bkt_name: string, dest_obj_name: string): Res => {
    try {
      var e = await this._bucket.exists(src_bkt_name);
      if (e.err) return e;
      e = await this._bucket.exists(dest_bkt_name);
      if (e.err) return e;
      e = await this.exists(src_bkt_name, src_obj_name);
      if (e.err) return e;
      e = await this.exists(dest_bkt_name, dest_obj_name);
      if (e.err && e.status !== status.NOT_FOUND) return e;
      else if (e.status === status.OK) return { ...Response.conflict, msg: `Object name ${dest_obj_name} already exists` };
      const src = new CopySourceOptions({ Bucket: src_bkt_name, Object: src_obj_name });
      const dest = new CopyDestinationOptions({ Bucket: dest_bkt_name, Object: dest_obj_name });
      await this._client.copyObject(src, dest);
      return Response.db_update;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public delete = async (obj_name: string, bkt_name: string, opts?: RemoveOptions): Res => {
    try {
      var e = await this._bucket.exists(bkt_name);
      if (e.err) return e;
      e = await this.exists(obj_name, bkt_name);
      if (e.err) return e;
      await this._client.removeObject(bkt_name, obj_name, opts || {});
      return Response.db_update;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public get = async (bkt_name: string, obj_name: string): Res => {
    try {
      var e = await this._bucket.exists(bkt_name);
      if (e.err) return e;
      e = await this.exists(bkt_name, obj_name);
      if (e.err) return e;
      const data = await this._client.statObject(bkt_name, obj_name);
      return { ...Response.ok, data };
    } catch (err: any) {
      if (err.code === "NotFound") return Response.not_found;
      return Response.errorFromErr(err);
    }
  };

  public getPresignedUrl = async (bkt_name: string, obj_name: string, exp_s: number = 3600, download: boolean = false): Res => {
    try {
      var e = await this._bucket.exists(bkt_name);
      if (e.err) return e;
      e = await this.exists(bkt_name, obj_name);
      if (e.err) return e;
      const resHeaders: PreSignRequestParams = {};
      if (download) resHeaders["response-content-disposition"] = `attachment; filename="${obj_name}"`;
      const data = await this._client.presignedGetObject(bkt_name, obj_name, exp_s, resHeaders);
      return { ...Response.ok, data };
    } catch (err: any) {
      if (err.code === "NoSuchBucket") return { ...Response.not_found, msg: err.message };
      return Response.errorFromErr(err);
    }
  };

  public list = async (bkt_name: string, opts?: Partial<{ prefix: string; recursive: boolean }>): Res => {
    try {
      const e = await this._bucket.exists(bkt_name);
      if (e.err) return e;
      const data = await new Promise<any[]>((resolve, reject) => {
        const objects: any[] = [];
        const stream = this._client.listObjectsV2(bkt_name, opts?.prefix || "", opts?.recursive || false);
        stream.on("data", (obj) => objects.push(obj));
        stream.on("error", (err) => reject(err));
        stream.on("end", () => resolve(objects));
      });
      return { ...Response.ok, data };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public exists = async (bkt_name: string, obj_name: string): Res => {
    try {
      const v = Validation.objectName(obj_name);
      if (v.err) return v;
      const e = await this._bucket.exists(bkt_name);
      if (e.err) return e;
      const data = !!(await this._client.statObject(bkt_name, obj_name));
      return { ...Response.ok, data };
    } catch (err: any) {
      if (err.code === "NotFound") return Response.no_content;
      return Response.errorFromErr(err);
    }
  };

  // file: Express.Multer.File,
  public upload = async (bkt_name: string, file: any, obj_name?: string, src?: string): Res => {
    try {
      var e = await this._bucket.exists(bkt_name);
      if (e.err) return e;
      const f_name = obj_name || file.originalname;
      const v = Validation.objectName(f_name);
      if (v.err && v.msg) return v;
      e = await this.exists(bkt_name, f_name);
      if (e.err && e.status !== status.NOT_FOUND) return e;
      else if (e.status === status.OK) return { ...Response.bad, msg: `Object name ${obj_name} already exists` };
      const f_path = file.path;
      const f_size = fs.statSync(f_path).size;
      const f_stream = fs.createReadStream(f_path);
      const meta = { "Content-Type": file.mimetype, "X-Amz-Meta-Uploaded-From": src || "unknown" };
      const info = await this._client.putObject(bkt_name, f_name, f_stream, f_size, meta);
      if (!info) throw new Error(`Failed to upload object ${f_name} to bucket ${bkt_name}}.`);
      return Response.db_update;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public value = () => ({ client: this._client, bucket: this._bucket.value() });
}
