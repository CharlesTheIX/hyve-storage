import { MinIOAdminApi } from "hyve-minio";
import { Router, Request, Response } from "express";
import HyveError from "../../../../lib/classes/HyveError";

export default (router: Router, minio: MinIOAdminApi): Router => {
  // Delete User
  router.route("/user").delete(async (request: Request, response: Response) => {
    try {
      const { username, alias } = request.body;
      if (!username || !alias) return HyveError.missingValuesError(response, ["alias", "username"]);
      const res = await minio.user.remove(username, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Get User Info
  router.route("/user").post(async (request: Request, response: Response) => {
    try {
      const { username, alias } = request.body;
      if (!username || !alias) return HyveError.missingValuesError(response, ["alias", "username"]);
      const res = await minio.user.info(username, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Create User
  router.route("/user").put(async (request: Request, response: Response) => {
    try {
      const { username, password, alias } = request.body;
      if (!username || !password || !alias) return HyveError.missingValuesError(response, ["alias", "username", "password"]);
      const res = await minio.user.add(username, password, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // List Users
  router.route("/user/all").post(async (request: Request, response: Response) => {
    try {
      const { alias } = request.body;
      if (!alias) return HyveError.missingValuesError(response, ["alias"]);
      const res = await minio.user.list(alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Disable User
  router.route("/user/disable").patch(async (request: Request, response: Response) => {
    try {
      const { username, alias } = request.body;
      if (!alias || !username) return HyveError.missingValuesError(response, ["alias", "username"]);
      const res = await minio.user.disable(username, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Enable User
  router.route("/user/enable").patch(async (request: Request, response: Response) => {
    try {
      const { username, alias } = request.body;
      if (!alias || !username) return HyveError.missingValuesError(response, ["alias", "username"]);
      const res = await minio.user.enable(username, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  return router;
};
