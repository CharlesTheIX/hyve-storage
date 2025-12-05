import fs from "fs";
import multer from "multer";
import { MinIOAdminApi } from "hyve-minio";
import { Router, Request, Response } from "express";
import HyveError from "../../../../lib/classes/HyveError";

export default (router: Router, minio: MinIOAdminApi, upload: multer.Multer): Router => {
  // Remove Alias
  router.route("/alias").delete(async (request: Request, response: Response) => {
    try {
      const { alias } = request.body;
      if (!alias) return HyveError.missingValuesError(response, ["alias"]);
      const res = await minio.alias.remove(alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Export Alias
  router.route("/alias").post(async (request: Request, response: Response) => {
    try {
      const { alias } = request.body;
      if (!alias) return HyveError.missingValuesError(response, ["alias"]);
      const res = await minio.alias.export(alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Set Alias
  router.route("/alias").put(async (request: Request, response: Response) => {
    try {
      const { alias, endpoint, port, access_key, secret_key } = request.body;
      if (!alias || !endpoint || !port || !access_key || !secret_key) {
        return HyveError.missingValuesError(response, ["alias", "endpoint", "port", "access_key", "secret_key"]);
      }
      const res = await minio.alias.set(alias, endpoint, port, access_key, secret_key);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // List Aliases
  router.route("/alias/all").post(async (_, response: Response) => {
    try {
      const res = await minio.alias.list();
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Import Alias
  router.route("/alias/upload").put(upload.single("file"), async (request: Request, response: Response) => {
    try {
      const file = request.file;
      const { alias } = request.body;
      if (!alias || !file) return HyveError.missingValuesError(response, ["alias", "file"]);
      const res = await minio.alias.import(alias, file.path);
      fs.unlinkSync(file.path);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  return router;
};
