import Validation from "../../../Validation.js";
import Policy, { PolicyItem } from "../../../Policy.js";
import { Client, NotificationConfig, ObjectLockInfo } from "minio";
import Response, { MinIOResponse, status } from "../../../Response.js";
import { LifecycleConfig, EncryptionConfig, ReplicationConfigOpts, BucketVersioningConfiguration, Tags } from "minio/dist/main/internal/type.js";

type Res = Promise<MinIOResponse>;

export default class Bucket {
  private _client: Client;

  private constructor(client: Client) {
    this._client = client;
  }

  public static init = (client: Client): Bucket => new Bucket(client);

  // ------------------------------------------------------------------------------------------------------------------
  public get client() {
    return this._client;
  }

  // ------------------------------------------------------------------------------------------------------------------
  public create = async (bkt_name: string, obj_locking: boolean = false): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err && e.status !== status.NOT_FOUND) return e;
      else if (e.status === status.OK) return { ...Response.conflict, msg: `Bucket name ${bkt_name} already exists` };
      const make_options = { ObjectLocking: obj_locking };
      await this._client.makeBucket(bkt_name, undefined, make_options);
      return Response.db_update;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public delete = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.removeBucket(bkt_name);
      return Response.db_update;
    } catch (err: any) {
      if (err.code === "BucketNotEmpty") return { ...Response.forbidden, msg: err.message };
      return Response.errorFromErr(err);
    }
  };

  public deleteNotifications = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.removeAllBucketNotification(bkt_name);
      return Response.db_update;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public deleteEncryption = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.removeBucketEncryption(bkt_name);
      return Response.db_update;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public deleteLifecycle = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.removeBucketLifecycle(bkt_name);
      return Response.db_update;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public deleteReplication = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.removeBucketReplication(bkt_name);
      return Response.db_update;
    } catch (err: any) {
      if (err.code === "XMinioAdminRemoteTargetNotFoundError") return { ...Response.no_content, msg: err.message };
      return Response.errorFromErr(err);
    }
  };

  public deleteTagging = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.removeBucketTagging(bkt_name);
      return Response.db_update;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public exists = async (bkt_name: string): Res => {
    try {
      const v = Validation.bucketName(bkt_name);
      if (v.err) return v;
      const data = !!(await this._client.bucketExists(bkt_name));
      if (!data) return Response.no_content;
      return { ...Response.ok, data };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public get = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      const res = await this._client.listBuckets();
      const data = res.find((i) => i.name === bkt_name);
      if (!data) return Response.not_found;
      return { ...Response.ok, data };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public getEncryption = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      const data = await this._client.getBucketEncryption(bkt_name);
      return { ...Response.ok, data };
    } catch (err: any) {
      if (err.code === "ServerSideEncryptionConfigurationNotFoundError") return { ...Response.not_found, msg: err.message };
      return Response.errorFromErr(err);
    }
  };

  public getLifecycle = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      const data = await this._client.getBucketLifecycle(bkt_name);
      return { ...Response.ok, data };
    } catch (err: any) {
      if (err.code === "NoSuchLifecycleConfiguration") return { ...Response.no_content, msg: err.message };
      return Response.errorFromErr(err);
    }
  };

  public getNotification = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      const data = await this._client.getBucketNotification(bkt_name);
      return { ...Response.ok, data };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public getObjectLockConfig = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      const data = await new Promise<ObjectLockInfo | null>((resolve, reject) => {
        this._client.getObjectLockConfig(bkt_name, (err, res) => {
          if (err) return reject(err);
          resolve(res || null);
        });
      });
      return { ...Response.ok, data };
    } catch (err: any) {
      if (err.code === "ObjectLockConfigurationNotFoundError") return { ...Response.no_content, msg: err.message };
      return Response.errorFromErr(err);
    }
  };

  public getPolicy = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      var data: any = await this._client.getBucketPolicy(bkt_name);
      const v = Validation.parseJSON(data);
      if (v.err) return v;
      if (v.data === "") return Response.no_content;
      if (!v.data) throw new Error("Invalid bucket policy.");
      return { ...Response.ok, data: v.data };
    } catch (err: any) {
      if (err.code === "NoSuchBucketPolicy") return { ...Response.no_content, msg: err.message };
      return Response.errorFromErr(err);
    }
  };

  public getSize = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      var obj_count = 0;
      const data = await new Promise((resolve, reject) => {
        var total_size: number = 0;
        const stream = this._client.listObjectsV2(bkt_name, "", true);
        stream.on("data", (obj) => {
          obj_count++;
          total_size += obj.size;
          return;
        });
        stream.on("error", (err) => reject(err));
        stream.on("end", () => resolve({ size: total_size, objects: obj_count }));
      });
      return { ...Response.ok, data };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public getTagging = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      const data = await this._client.getBucketTagging(bkt_name);
      if (data.length === 0) return Response.no_content;
      return { ...Response.ok, data };
    } catch (err: any) {
      if (err.code === "NoSuchTagSet") return { ...Response.no_content, msg: err.message };
      return Response.errorFromErr(err);
    }
  };

  public getVersioning = async (bkt_name: string): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      const data = await this._client.getBucketVersioning(bkt_name);
      if (!data) return Response.no_content;
      return { ...Response.ok, data };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public list = async (): Res => {
    try {
      var data = await this._client.listBuckets();
      if (data.length === 0) return Response.no_content;
      return { ...Response.ok, data };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public listIncompleteUploads = async (bkt_name: string, opts?: Partial<{ prefix: string; recursive: boolean }>): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      const data = await new Promise<any[]>((resolve, reject) => {
        const objects: any[] = [];
        const stream = this._client.listIncompleteUploads(bkt_name, opts?.prefix || "", opts?.recursive || false);
        stream.on("data", (obj) => objects.push(obj));
        stream.on("error", (err) => reject(err));
        stream.on("end", () => resolve(objects));
      });
      if (data.length === 0) return Response.no_content;
      return { ...Response.ok, data };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  //TODO: figure out encryption
  public setEncryption = async (bkt_name: string, config?: EncryptionConfig): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.setBucketEncryption(bkt_name, config);
      return Response.db_update;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public setLifecycle = async (bkt_name: string, config: LifecycleConfig): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.setBucketLifecycle(bkt_name, config);
      return Response.ok;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  //TODO: figure out notifications
  public setNotification = async (bkt_name: string, config: NotificationConfig): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.setBucketNotification(bkt_name, config);
      return Response.ok;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public setObjectLockConfig = async (bkt_name: string, config: Omit<ObjectLockInfo, "objectLockEnabled">): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      this._client.setObjectLockConfig(bkt_name, config);
      return Response.ok;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public setPolicy = async (bkt_name: string, policy_data: { version?: string; items: PolicyItem[] }): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      const policy = Policy.init(policy_data.items, policy_data.version);
      const policy_str = policy.stringify();
      if (!policy_str) return { ...Response.bad, msg: `Invalid bucket policy_data` };
      this._client.setBucketPolicy(bkt_name, policy_str);
      return Response.ok;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public setReplication = async (bkt_name: string, config: ReplicationConfigOpts): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      this._client.setBucketReplication(bkt_name, config);
      return Response.ok;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public setTagging = async (bkt_name: string, tags: Tags): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.setBucketTagging(bkt_name, tags);
      return Response.ok;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public setVersioning = async (bkt_name: string, config: BucketVersioningConfiguration): Res => {
    try {
      const e = await this.exists(bkt_name);
      if (e.err) return e;
      await this._client.setBucketVersioning(bkt_name, config);
      return Response.ok;
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public value = () => ({ client: this._client });
}
