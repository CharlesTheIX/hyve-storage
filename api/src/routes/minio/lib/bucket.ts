import { MinIOClientApi } from "hyve-minio";
import { Router, Request, Response } from "express";
import HyveError from "../../../lib/classes/HyveError";

export default (router: Router, minio: MinIOClientApi): Router => {
  // Delete Bucket
  router.route("/bucket").delete(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.delete(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Get Bucket Info
  router.route("/bucket").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.get(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Create Bucket
  router.route("/bucket").put(async (request: Request, response: Response) => {
    try {
      const { bucket_name, object_locking } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.create(bucket_name, object_locking);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // List Buckets
  router.route("/bucket/all").post(async (_, response: Response) => {
    try {
      const res = await minio.bucket.list();
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // TODO
  // Delete Bucket Encryption
  router.route("/bucket/encryption").delete(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.deleteEncryption(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // TODO
  // Get Bucket Encryption
  router.route("/bucket/encryption").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.getEncryption(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // TODO
  // Set Bucket Encryption
  router.route("/bucket/encryption").put(async (request: Request, response: Response) => {
    try {
      const { bucket_name, config } = request.body;
      if (!bucket_name || !config) return HyveError.missingValuesError(response, ["bucket_name", "config"]);
      const res = await minio.bucket.setEncryption(bucket_name, config);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Check Bucket Exists
  router.route("/bucket/exists").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.exists(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // List Incomplete Uploads
  router.route("/bucket/incomplete-uploads").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name, options } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.listIncompleteUploads(bucket_name, options);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/lifecycle").delete(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.deleteLifecycle(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/lifecycle").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.getLifecycle(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/lifecycle").put(async (request: Request, response: Response) => {
    try {
      const { bucket_name, config } = request.body;
      if (!bucket_name || !config) return HyveError.missingValuesError(response, ["bucket_name", "config"]);
      const res = await minio.bucket.setLifecycle(bucket_name, config);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/notification").delete(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.deleteNotifications(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/notification").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.getNotification(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/notification").put(async (request: Request, response: Response) => {
    try {
      const { bucket_name, config } = request.body;
      if (!bucket_name || !config) return HyveError.missingValuesError(response, ["bucket_name", "config"]);
      const res = await minio.bucket.setNotification(bucket_name, config);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/object-lock-config").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.getObjectLockConfig(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/object-lock-config").put(async (request: Request, response: Response) => {
    try {
      const { bucket_name, config } = request.body;
      if (!bucket_name || !config) return HyveError.missingValuesError(response, ["bucket_name", "config"]);
      const res = await minio.bucket.setObjectLockConfig(bucket_name, config);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/policy").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.getPolicy(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/policy").put(async (request: Request, response: Response) => {
    try {
      const { bucket_name, policy_items, version } = request.body;
      if (!bucket_name || !policy_items || policy_items.length === 0) return HyveError.missingValuesError(response, ["bucket_name", "policy_items"]);
      const res = await minio.bucket.setPolicy(bucket_name, { version, items: policy_items });
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/replication").delete(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.deleteReplication(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  router.route("/bucket/replication").put(async (request: Request, response: Response) => {
    try {
      const { bucket_name, config } = request.body;
      if (!bucket_name || !config) return HyveError.missingValuesError(response, ["bucket_name", "config"]);
      const res = await minio.bucket.setReplication(bucket_name, config);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Get Bucket Size
  router.route("/bucket/size").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.getSize(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Bucket Tagging
  router.route("/bucket/tagging").delete(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.deleteTagging(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Get Bucket Tagging
  router.route("/bucket/tagging").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.getTagging(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Set Bucket Tagging
  router.route("/bucket/tagging").put(async (request: Request, response: Response) => {
    try {
      const { bucket_name, tags } = request.body;
      if (!bucket_name || !tags) return HyveError.missingValuesError(response, ["bucket_name", "tags"]);
      const res = await minio.bucket.setTagging(bucket_name, tags);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // TODO: add an add and remove tag route?

  // Bucket Versioning
  router.route("/bucket/versioning").post(async (request: Request, response: Response) => {
    try {
      const { bucket_name } = request.body;
      if (!bucket_name) return HyveError.missingValuesError(response, ["bucket_name"]);
      const res = await minio.bucket.getVersioning(bucket_name);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // TODO
  // Set Bucket Versioning
  router.route("/bucket/versioning").put(async (request: Request, response: Response) => {
    try {
      const { bucket_name, config } = request.body;
      if (!bucket_name || !config) return HyveError.missingValuesError(response, ["bucket_name", "config"]);
      const res = await minio.bucket.setVersioning(bucket_name, config);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  return router;
};
