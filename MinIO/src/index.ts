import MinIO from "./lib/MinIO/index.js";
import { type MinIOResponse } from "./lib/Response.js";
import Command, { type CommandOptions } from "./lib/Command.js";
import { MinIOAdminApi, MinIOClientApi } from "./lib/MinIOAPI/index.js";

const minioController = Command.minioController;
const minio_controller_details = Command.minio_controller_details;

export default MinIO;
export { type MinIOResponse, type CommandOptions };
export { minioController, minio_controller_details, MinIOAdminApi, MinIOClientApi };
