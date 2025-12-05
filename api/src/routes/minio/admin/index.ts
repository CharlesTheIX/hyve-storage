import multer from "multer";
import user from "./lib/user";
import alias from "./lib/alias";
import group from "./lib/group";
import express, { Router } from "express";
import { MinIOAdminApi } from "hyve-minio";
import getEnvVars from "../../../lib/getEnvVars";

var minio: MinIOAdminApi;
const vars = getEnvVars().minio;
const upload = multer({ dest: "/tmp" });
var router: Router = express.Router();
(async () => {
  const protocol = vars.use_SSL ? "https://" : "http://";
  minio = await MinIOAdminApi.init(vars.alias, `${protocol}${vars.endpoint}`, vars.port, vars.access_key, vars.secret_key);
  router = alias(router, minio, upload);
  router = group(router, minio);
  router = user(router, minio);
})();
export default router;
