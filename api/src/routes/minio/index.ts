import bucket from "./lib/bucket";
import object from "./lib/object";
import express, { Router } from "express";
import { MinIOClientApi } from "hyve-minio";
import getEnvVars from "../../lib/getEnvVars";

const vars = getEnvVars().minio;
var router: Router = express.Router();
const minio = MinIOClientApi.init(vars.endpoint, vars.port, vars.access_key, vars.secret_key, vars.use_SSL);
router = bucket(router, minio);
router = object(router, minio);
export default router;
