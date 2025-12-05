// import fs from "fs";
// import multer from "multer";
// import logError from "../lib/logError";
// import Bucket from "../lib/classes/Bucket";
// import { SERVER_ERROR, BAD } from "../globals";
// import Validation from "../lib/classes/Validation";
// import express, { Router, Request, Response } from "express";

// // ----------------------------------------------------------------------------
// /* Public Router */
// // ----------------------------------------------------------------------------
// const bucket = Bucket.init();
// const router: Router = express.Router();
// const upload = multer({ dest: "/tmp" });

// router.route("/").post(async (request: Request, response: Response) => {
//   const { filters } = request.body;

//   try {
//     const res = await bucket.listBuckets(filters);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/by-company-id").post(async (request: Request, response: Response) => {
//   const { company_id, filters } = request.body;
//   if (!company_id) return response.json({ ...BAD, msg: "Missing required value(s): company_id" });

//   try {
//     const res = await bucket.listBucketsByCompanyId(company_id, filters);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/by-id").delete(async (request: Request, response: Response) => {
//   const { bucket_id } = request.body;
//   if (!bucket_id) return response.json({ ...BAD, msg: "Missing required value(s): bucket_id" });

//   try {
//     const res = await bucket.removeBucketById(bucket_id);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/by-id").patch(async (request: Request, response: Response) => {
//   const { bucket_id, update, filters } = request.body;
//   if (!bucket_id || !update) return response.json({ ...BAD, msg: "Missing required value(s): bucket_id, update" });

//   try {
//     const res = await bucket.updateBucketById(bucket_id, update, filters);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/by-id").post(async (request: Request, response: Response) => {
//   const { bucket_id, filters } = request.body;
//   if (!bucket_id) return response.json({ ...BAD, msg: "Missing required value(s): bucket_id" });

//   try {
//     const res = await bucket.getBucketById(bucket_id, filters);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/by-name").post(async (request: Request, response: Response) => {
//   const { bucket_name, filters } = request.body;
//   if (!bucket_name) return response.json({ ...BAD, msg: `Missing required value(s): bucket_name` });

//   try {
//     const res = await bucket.getBucketByName(bucket_name, filters);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/create").put(async (request: Request, response: Response) => {
//   const { bucket_name, company_id, max_size_bytes, permissions } = request.body;
//   if (!bucket_name || !max_size_bytes || !permissions || permissions.length === 0) {
//     return response.json({ ...BAD, msg: `Missing required value(s): bucket_name, max_size_bytes, permissions` });
//   }

//   try {
//     const res = await bucket.createBucket(bucket_name, max_size_bytes, company_id, permissions);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/exists").post(async (request: Request, response: Response) => {
//   const { bucket_name } = request.body;
//   if (!bucket_name) return response.json({ ...BAD, msg: `Missing required value(s): bucket_name` });

//   try {
//     const res = await bucket.getBucketExists(bucket_name);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/lifecycle").delete(async (request: Request, response: Response) => {
//   const { bucket_id, identifier } = request.body;
//   if (!bucket_id || !identifier) {
//     return response.json({ ...BAD, msg: `Missing required value(s): bucket_id, identifier` });
//   }

//   try {
//     const res = await bucket.removeBucketLifecycle(bucket_id, identifier);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/lifecycle").patch(async (request: Request, response: Response) => {
//   const { bucket_id, days, identifier, type, status, prefix } = request.body;
//   if (!bucket_id || !days || !identifier || !type) {
//     return response.json({
//       ...BAD,
//       msg: `Missing required value(s): bucket_id, days, identifier, type, status, prefix`,
//     });
//   }

//   try {
//     const res = await bucket.addBucketLifecycle(bucket_id, identifier, type, status, days, prefix);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/lifecycle").post(async (request: Request, response: Response) => {
//   const { bucket_id } = request.body;
//   if (!bucket_id) {
//     return response.json({ ...BAD, msg: `Missing required value(s): bucket_id` });
//   }

//   try {
//     const res = await bucket.getBucketLifecycles(bucket_id);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/object-lock-config").patch(async (request: Request, response: Response) => {
//   const { bucket_id, unit, mode, validity } = request.body;
//   if (!bucket_id || !validity || !unit || !mode) {
//     return response.json({ ...BAD, msg: `Missing required value(s): bucket_id, validity, mode, unit` });
//   }

//   try {
//     const res = await bucket.addBucketObjectLockConfig(bucket_id, unit, mode, validity);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/object-lock-config").post(async (request: Request, response: Response) => {
//   const { bucket_id } = request.body;
//   if (!bucket_id) {
//     return response.json({ ...BAD, msg: `Missing required value(s): bucket_id` });
//   }

//   try {
//     const res = await bucket.getBucketObjectLockConfig(bucket_id);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/tagging").delete(async (request: Request, response: Response) => {
//   const { bucket_id, tag } = request.body;
//   if (!bucket_id || !tag) {
//     return response.json({ ...BAD, msg: `Missing required value(s): bucket_id, tag` });
//   }

//   try {
//     const res = await bucket.removeBucketTag(bucket_id, tag);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/tagging").patch(async (request: Request, response: Response) => {
//   const { bucket_id, tag } = request.body;
//   if (!bucket_id || !tag) {
//     return response.json({ ...BAD, msg: `Missing required value(s): bucket_id, tag` });
//   }

//   try {
//     const res = await bucket.addBucketTag(bucket_id, tag);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/tagging").post(async (request: Request, response: Response) => {
//   const { bucket_id } = request.body;
//   if (!bucket_id) {
//     return response.json({ ...BAD, msg: `Missing required value(s): bucket_id` });
//   }

//   try {
//     const res = await bucket.getBucketTags(bucket_id);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/versioning").patch(async (request: Request, response: Response) => {
//   const { bucket_id, Status, MFADelete, ExcludePrefixes, ExcludeFolders } = request.body;
//   if (!bucket_id || !Status) {
//     return response.json({ ...BAD, msg: `Missing required value(s): bucket_id, Status` });
//   }

//   try {
//     const res = await bucket.addBucketVersioning(bucket_id, Status, MFADelete, ExcludePrefixes, ExcludeFolders);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/tagging").post(async (request: Request, response: Response) => {
//   const { bucket_id } = request.body;
//   if (!bucket_id) {
//     return response.json({ ...BAD, msg: `Missing required value(s): bucket_id` });
//   }

//   try {
//     const res = await bucket.getBucketVersioning(bucket_id);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// // Objects
// router.route("/objects").post(async (request: Request, response: Response) => {
//   const { bucket_id } = request.body;
//   if (!bucket_id) return response.json({ ...BAD, msg: `Missing required value(s): bucket_id` });

//   try {
//     const res = await bucket.listObjects(bucket_id);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/objects/by-name").delete(async (request: Request, response: Response) => {
//   const { bucket_id, object_name } = request.body;
//   if (!bucket_id || !object_name)
//     return response.json({ ...BAD, msg: "Missing required value(s): bucket_id, object_name" });

//   try {
//     const res = await bucket.removeObject(bucket_id, object_name);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/objects/by-name").post(async (request: Request, response: Response) => {
//   const { bucket_id, object_name } = request.body;
//   if (!bucket_id || !object_name)
//     return response.json({ ...BAD, msg: "Missing required value(s): bucket_id, object_name" });

//   try {
//     const res = await bucket.getObject(bucket_id, object_name);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// router.route("/objects/presigned-url").post(async (request: Request, response: Response): Promise<any> => {
//   const { bucket_id, object_name, expiration_s, download } = request.body;
//   if (!bucket_id || !object_name) {
//     return response.json({ ...BAD, msg: "Missing Required value(s): bucket_id, object_name." });
//   }

//   try {
//     const res = await bucket.getObjectPresignedUrl(bucket_id, object_name, expiration_s, download);
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json(SERVER_ERROR);
//   }
// });

// router
//   .route("/objects/upload")
//   .put(upload.single("file"), async (request: Request, response: Response): Promise<any> => {
//     const { bucket_id, object_name, from_source } = request.body;
//     const file = request.file;
//     if (!bucket_id || !file) {
//       return response.json({ ...BAD, msg: "Missing Required value(s): bucket_id, file." });
//     }

//     const valid_mimetype = Validation.isValidMimeType(file);
//     if (valid_mimetype.error) {
//       fs.unlinkSync(file.path);
//       return response.json({ ...BAD, msg: valid_mimetype.message });
//     }

//     try {
//       const res = await bucket.uploadObject(bucket_id, file, object_name, from_source);
//       fs.unlinkSync(file.path);
//       return response.json(res);
//     } catch (err: any) {
//       logError({ ...SERVER_ERROR, msg: err.message });
//       return response.status(SERVER_ERROR.status!!).json(SERVER_ERROR);
//     }
//   });

// // ----------------------------------------------------------------------------
// /* Admin Router */
// // ----------------------------------------------------------------------------

// router.route("/remove-all").delete(async (_, response: Response) => {
//   try {
//     const res = await bucket.removeAllBuckets();
//     return response.json(res);
//   } catch (err: any) {
//     logError({ ...SERVER_ERROR, msg: err.message });
//     return response.status(SERVER_ERROR.status!!).json({ ...SERVER_ERROR, data: err });
//   }
// });

// export default router;
