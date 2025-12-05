import { MinIOAdminApi } from "hyve-minio";
import { Router, Request, Response } from "express";
import HyveError from "../../../../lib/classes/HyveError";

export default (router: Router, minio: MinIOAdminApi): Router => {
  // Delete Group
  router.route("/group").delete(async (request: Request, response: Response) => {
    try {
      const { group, alias, usernames } = request.body;
      if (!group || !alias) return HyveError.missingValuesError(response, ["alias", "group"]);
      const res = await minio.group.remove(group, alias, usernames);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Get Group Info
  router.route("/group").post(async (request: Request, response: Response) => {
    try {
      const { group, alias } = request.body;
      if (!group || !alias) return HyveError.missingValuesError(response, ["alias", "group"]);
      const res = await minio.group.info(group, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Create Group
  router.route("/group").put(async (request: Request, response: Response) => {
    try {
      const { group, alias, usernames } = request.body;
      if (!group || !alias || !usernames) return HyveError.missingValuesError(response, ["alias", "group", "usernames"]);
      const res = await minio.group.add(group, usernames, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // List Groups
  router.route("/group/all").post(async (request: Request, response: Response) => {
    try {
      const { alias } = request.body;
      if (!alias) return HyveError.missingValuesError(response, ["alias"]);
      const res = await minio.group.list(alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Disable Group
  router.route("/group/disable").patch(async (request: Request, response: Response) => {
    try {
      const { group, alias } = request.body;
      if (!group || !alias) return HyveError.missingValuesError(response, ["alias", "group"]);
      const res = await minio.group.disable(group, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Enable Group
  router.route("/group/enable").patch(async (request: Request, response: Response) => {
    try {
      const { group, alias } = request.body;
      if (!group || !alias) return HyveError.missingValuesError(response, ["alias", "group"]);
      const res = await minio.group.enable(group, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Remove User from Group
  router.route("/group/user").delete(async (request: Request, response: Response) => {
    try {
      const { group, alias, username } = request.body;
      if (!group || !alias || !username) return HyveError.missingValuesError(response, ["alias", "group", "username"]);
      const res = await minio.group.removeUser(group, username, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  // Add User to Group
  router.route("/group/user").put(async (request: Request, response: Response) => {
    try {
      const { group, alias, username } = request.body;
      if (!group || !alias || !username) return HyveError.missingValuesError(response, ["alias", "group", "username"]);
      const res = await minio.group.addUser(group, username, alias);
      return response.json(res);
    } catch (err: any) {
      return HyveError.handle(err);
    }
  });

  return router;
};
