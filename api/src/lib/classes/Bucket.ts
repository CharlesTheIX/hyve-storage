// import fs from "fs";
// import logError from "../logError";
// import Validation from "./Validation";
// import getEnvVars from "../getEnvVars";
// import handleError from "../handleError";
// import { MinIOClientApi } from "hyve-minio";
// import Model from "../../models/Bucket.model";
// import mongoose, { isValidObjectId } from "mongoose";
// // import { LifecycleConfig, LifecycleRule } from "minio";
// import applyMongoFilters from "../mongo/applyMongoFilters";
// // import getCompanyById from "../mongo/companies/getCompanyById";
// // import addCompanyBucketId from "../mongo/companies/addCompanyBucketId";
// // import removeCompanyBucketId from "../mongo/companies/removeCompanyBucketId";
// import { BAD, CONFLICT, DB_UPDATED, NO_CONTENT, NOT_FOUND, OK, PARTIAL_UPDATE } from "../../globals";

// export default class Bucket {
//   minio: MinIOClientApi;

//   constructor() {
//     const vars = getEnvVars().minio;
//     this.minio = MinIOClientApi.init(vars.endpoint, vars.port, vars.access_key, vars.secret_key, vars.use_SSL);
//   }

//   // --------------------------------------------------------------------------
//   // Public Static Functions
//   // --------------------------------------------------------------------------
//   public static init = (): Bucket => new Bucket();

//   // --------------------------------------------------------------------------
//   // METHODS
//   // --------------------------------------------------------------------------
//   /* A */
//   public addBucketLifecycle = async (
//     bucket_id: string,
//     identifier: string,
//     type: string,
//     status: boolean,
//     days: number,
//     prefix?: string
//   ): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       // const rule: LifecycleRule = { ID: identifier, Status: status ? "Enabled" : "Disabled" };
//       const rule: any = { ID: identifier, Status: status ? "Enabled" : "Disabled" };
//       if (prefix) rule.Filter = { Prefix: prefix };
//       switch (type) {
//         case "Expiration":
//           rule.Expiration = { Days: days };
//           break;
//         case "NoncurrentVersionExpiration":
//           rule.NoncurrentVersionExpiration = { NoncurrentDays: days };
//           break;
//         case "AbortIncompleteMultipartUpload":
//           rule.AbortIncompleteMultipartUpload = { DaysAfterInitiation: days };
//           break;
//         default:
//           return { ...BAD, msg: `Invalid lifecycle type ${type}` };
//       }
//       // const config: LifecycleConfig = { Rule: [] };
//       const config: any = { Rule: [] };
//       const lifecycle = await this.minio.bucket.getLifecycle(bucket_name);
//       if (lifecycle.err) return lifecycle;
//       if (!lifecycle.data) config.Rule = [rule];
//       else if (!Array.isArray(lifecycle.data.Rule)) config.Rule = [{ ...lifecycle.data.Rule }, rule];
//       else config.Rule = [...lifecycle.data.Rule, rule];
//       return await this.minio.bucket.setLifecycle(bucket_name, config);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public addBucketObjectLockConfig = async (
//     bucket_id: string,
//     mode: string,
//     unit: string,
//     validity: number
//   ): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       const tags = await this.minio.bucket.getObjectLockConfig(bucket_name);
//       if (tags.err) return tags;
//       var config: any = {
//         mode,
//         unit,
//         validity,
//       };
//       return await this.minio.bucket.setObjectLockConfig(bucket_name, config);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public addBucketTag = async (bucket_id: string, tag: string): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       const tags = await this.minio.bucket.getTagging(bucket_name);
//       if (tags.err) return tags;
//       var update: any = {};
//       if (!tags.data) {
//         update[`${tag}`] = tag;
//       } else {
//         const exists = tags.data.find((t: any) => t.Key === tag);
//         if (exists) return { ...CONFLICT, msg: `Tag ${tag} already exists` };
//         update[`${tag}`] = tag;
//         tags.data.forEach((t: any) => {
//           update[`${t.Key}`] = t.Value;
//         });
//       }
//       return await this.minio.bucket.setTagging(bucket_name, update);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public addBucketVersioning = async (
//     bucket_id: string,
//     Status: string,
//     MFADelete?: string,
//     ExcludePrefixes?: string[],
//     ExcludeFolders?: boolean
//   ): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       const config: any = {
//         Status,
//         MFADelete,
//         ExcludeFolders,
//         ExcludePrefixes,
//       };
//       return await this.minio.bucket.setVersioning(bucket_name, config);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   /* C */
//   public createBucket = async (
//     bucket_name: string,
//     max_size_bytes: number,
//     company_id: string,
//     permissions: number[]
//   ): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(company_id);
//       if (company_id && !valid) return { ...BAD, msg: `Invalid company_id ${company_id}` };
//       var exists = await this.getBucketExists(bucket_name);
//       if (exists.err) return exists;
//       if (exists.status === OK.status) return { ...CONFLICT, msg: `Bucket name ${bucket_name} already exists` };
//       exists = await this.minio.bucket.exists(bucket_name);
//       if (exists.err) return exists;
//       if (exists.status === OK.status) return { ...CONFLICT, msg: `Bucket name ${bucket_name} already exists` };
//       const new_bucket = await this.minio.bucket.create(bucket_name);
//       if (new_bucket.err) return new_bucket;
//       var res = DB_UPDATED;
//       const new_doc = await new Model({ name: bucket_name, max_size_bytes, company_id, permissions }).save();
//       if (!new_doc) {
//         res = {
//           ...PARTIAL_UPDATE,
//           msg: `Minio bucket ${bucket_name} created but failed to created bucket in database`,
//         };
//         logError(res);
//         return res;
//       }
//       if (company_id) {
//         const company_update = await addCompanyBucketId(company_id, new_doc._id.toString());
//         if (company_update.err) {
//           res = {
//             ...PARTIAL_UPDATE,
//             msg: `Minio & database bucket ${bucket_name} created but failed to update company ${company_id} `,
//           };
//           logError(res);
//           return res;
//         }
//       }
//       return res;
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   /* G */
//   public getBucketById = async (bucket_id: string, filters?: Partial<ApiFilters>): Promise<ApiResponse> => {
//     try {
//       const valid = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const _id = new mongoose.Types.ObjectId(bucket_id);
//       const query = Model.findById(_id);
//       const data = await applyMongoFilters(query, filters).lean().exec();
//       if (!data) return NOT_FOUND;
//       return { ...OK, data };
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public getBucketByName = async (bucket_name: string, filters?: Partial<ApiFilters>): Promise<ApiResponse> => {
//     try {
//       const valid = Validation.isValidBucketName(bucket_name);
//       if (valid.error) return { ...BAD, msg: valid.message };
//       const query = Model.findOne({ name: bucket_name });
//       const data = await applyMongoFilters(query, filters).lean().exec();
//       if (!data) return NOT_FOUND;
//       return { ...OK, data };
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public getBucketExists = async (bucket_name: string): Promise<ApiResponse> => {
//     try {
//       const validation = Validation.isValidBucketName(bucket_name);
//       if (validation.error) return { ...BAD, msg: validation.message };
//       const data = !!(await Model.findOne({ name: bucket_name }).select({ _id: 1 }).lean().exec());
//       if (!data) return NO_CONTENT;
//       return { ...OK, data };
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public getBucketLifecycles = async (bucket_id: string): Promise<ApiResponse> => {
//     try {
//       const valid = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       return await this.minio.bucket.getLifecycle(bucket_name);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public getBucketObjectLockConfig = async (bucket_id: string): Promise<ApiResponse> => {
//     try {
//       const valid = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       return await this.minio.bucket.getObjectLockConfig(bucket_name);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public getBucketTags = async (bucket_id: string): Promise<ApiResponse> => {
//     try {
//       const valid = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       return await this.minio.bucket.getTagging(bucket_name);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public getBucketVersioning = async (bucket_id: string): Promise<ApiResponse> => {
//     try {
//       const valid = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       return await this.minio.bucket.getVersioning(bucket_name);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public getObject = async (bucket_id: string, object_name: string): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       valid = Validation.isValidObjectName(object_name);
//       if (valid.error) return { ...BAD, msg: valid.message };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       const exists = await this.minio.bucket.exists(bucket_name);
//       if (exists.err) return exists;
//       if (exists.status !== OK.status) return NOT_FOUND;
//       return await this.minio.object.get(bucket_name, object_name);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public getObjectPresignedUrl = async (
//     bucket_id: string,
//     object_name: string,
//     expiration_s?: number,
//     download?: boolean
//   ): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       valid = Validation.isValidObjectName(object_name);
//       if (valid.error) return { ...BAD, msg: valid.message };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       const exists = await this.minio.bucket.exists(bucket_name);
//       if (exists.err) return exists;
//       if (exists.status !== OK.status) return NOT_FOUND;
//       return await this.minio.object.getPresignedUrl(bucket_name, object_name, expiration_s, download);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   /* L */
//   public listBuckets = async (filters?: Partial<ApiFilters>): Promise<ApiResponse> => {
//     try {
//       const query = Model.find();
//       const data = await applyMongoFilters(query, filters).lean().exec();
//       if (data.length === 0) return NO_CONTENT;
//       const total = await Model.countDocuments();
//       return { ...OK, data, meta: { total } };
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public listBucketsByCompanyId = async (company_id: string, filters?: Partial<ApiFilters>): Promise<ApiResponse> => {
//     try {
//       const valid = isValidObjectId(company_id);
//       if (!valid) return { ...BAD, msg: `Invalid company_id ${company_id}` };
//       const company = await getCompanyById(company_id);
//       if (company.err) return company;
//       const query = Model.find({ company_id });
//       const data = await applyMongoFilters(query, filters).lean().exec();
//       if (data.length === 0) return NO_CONTENT;
//       const total = await Model.countDocuments();
//       return { ...OK, data, meta: { total } };
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public listObjects = async (bucket_id: string): Promise<ApiResponse> => {
//     try {
//       const valid = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       const exists = await this.minio.bucket.exists(bucket_name);
//       if (exists.err) return exists;
//       if (exists.status !== OK.status) return NOT_FOUND;
//       return await this.minio.object.list(bucket_name);
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   /* R */
//   public removeAllBuckets = async (): Promise<ApiResponse> => {
//     try {
//       await Model.deleteMany({}).exec();
//       return NO_CONTENT;
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public removeBucketById = async (bucket_id: string): Promise<ApiResponse> => {
//     try {
//       const valid = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name", "company_id"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       const minio_res = await this.minio.bucket.delete(bucket_name);
//       if (minio_res.err) return minio_res;
//       const _id = new mongoose.Types.ObjectId(bucket_id);
//       const deleted_doc = await Model.findByIdAndDelete(_id).exec();
//       if (!deleted_doc) {
//         const res = {
//           ...PARTIAL_UPDATE,
//           msg: `Bucket ${bucket_name} removed from Minio but failed to remove ${bucket_id} from the database`,
//         };
//         logError(res);
//         return res;
//       }
//       const company_id = bucket.data.company_id;
//       if (company_id) {
//         const company_update = await removeCompanyBucketId(company_id, bucket_id);
//         if (company_update.err) {
//           const res = {
//             ...PARTIAL_UPDATE,
//             msg: `Bucket ${bucket_name} removed from Minio and database but failed to remove ${bucket_id} from company ${company_id}`,
//           };
//           logError(res);
//           return res;
//         }
//       }
//       return NO_CONTENT;
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public removeBucketLifecycle = async (bucket_id: string, identifier: string): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       // const config: LifecycleConfig = { Rule: [] };
//       const config: any = { Rule: [] };
//       const lifecycle = await this.minio.bucket.getLifecycle(bucket_name);
//       if (lifecycle.err) return lifecycle;
//       if (!lifecycle.data) return NO_CONTENT;
//       if (!Array.isArray(lifecycle.data.Rule)) {
//         if (lifecycle.data.Rule.ID === identifier) return await this.minio.bucket.deleteLifecycle(bucket_name);
//         else return NO_CONTENT;
//         // } else config.Rule = lifecycle.data.Rule.filter((r: LifecycleRule) => r.ID !== identifier);
//       } else config.Rule = lifecycle.data.Rule.filter((r: any) => r.ID !== identifier);
//       const update = await this.minio.bucket.setLifecycle(bucket_name, config);
//       if (update.err) return update;
//       return NO_CONTENT;
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public removeBucketTag = async (bucket_id: string, tag: string): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       const tags = await this.minio.bucket.getTagging(bucket_name);
//       if (tags.err) return tags;
//       if (!tags.data) return NO_CONTENT;
//       const update: any = {};
//       tags.data.forEach((t: any) => {
//         if (t.Key == `${tag}`) return;
//         update[`${t.Key}`] = t.Value;
//       });
//       if (Object.keys(update).length === 0) {
//         const res = await this.minio.bucket.deleteTagging(bucket_name);
//         if (res.err) return res;
//       } else {
//         const res = await this.minio.bucket.setTagging(bucket_name, update);
//         if (res.err) return res;
//       }
//       return NO_CONTENT;
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public removeObject = async (bucket_id: string, object_name: string): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       valid = Validation.isValidObjectName(object_name);
//       if (valid.error) return { ...BAD, msg: valid.message };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name", "object_count", "consumption_bytes"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       const object = await this.minio.object.get(bucket_name, object_name);
//       if (object.err) return object;
//       var res = await this.minio.object.delete(bucket_name, object_name, {});
//       if (res.err) return res;
//       const bucket_update = await this.updateBucketById(bucket_id, {
//         object_count: bucket.data.object_count - 1,
//         consumption_bytes: bucket.data.consumption_bytes - object.data.size,
//       });
//       if (bucket_update.err) {
//         return {
//           ...PARTIAL_UPDATE,
//           msg: `Removed object ${object_name} from bucket ${bucket_name} but failed to update bucket data ${bucket_id}`,
//         };
//       }
//       return NO_CONTENT;
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   /* U */
//   public updateBucketById = async (
//     bucket_id: string,
//     update: Partial<BucketData>,
//     filters?: Partial<ApiFilters>
//   ): Promise<ApiResponse> => {
//     try {
//       var valid = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       valid = isValidObjectId(update.company_id);
//       if (update.company_id && !valid) return { ...BAD, msg: `Invalid company_id ${update.company_id}` };
//       const exists = await this.getBucketById(bucket_id);
//       if (exists.err) return exists;
//       const _id = new mongoose.Types.ObjectId(bucket_id);
//       const query: any = { $set: { updatedAt: new Date() }, $unset: {} };
//       if (update.permissions) query.$set.permissions = update.permissions;
//       if (update.object_count || update.object_count === 0) query.$set.object_count = update.object_count;
//       if (update.max_size_bytes || update.max_size_bytes === 0) query.$set.max_size_bytes = update.max_size_bytes;
//       if (update.consumption_bytes || update.consumption_bytes === 0)
//         query.$set.consumption_bytes = update.consumption_bytes;
//       const updated_doc = await applyMongoFilters(Model.findByIdAndUpdate(_id, query, { new: true }), filters)
//         .lean()
//         .exec();
//       if (!updated_doc) throw new Error("Bucket not updated");
//       return NO_CONTENT;
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };

//   public uploadObject = async (
//     bucket_id: string,
//     file: Express.Multer.File,
//     object_name?: string,
//     from_source?: string
//   ): Promise<ApiResponse> => {
//     try {
//       var valid: boolean | SimpleError = isValidObjectId(bucket_id);
//       if (!valid) return { ...BAD, msg: `Invalid bucket_id ${bucket_id}` };
//       const bucket = await this.getBucketById(bucket_id, { fields: ["name", "object_count", "consumption_bytes"] });
//       if (bucket.err) return bucket;
//       const bucket_name = bucket.data.name;
//       const file_name = object_name || file.originalname;
//       valid = Validation.isValidObjectName(file_name);
//       if (valid.error) return { ...BAD, msg: valid.message };
//       const file_path = file.path;
//       const file_size = fs.statSync(file_path).size;
//       const bucket_exists = await this.minio.bucket.exists(bucket_name);
//       if (bucket_exists.err) return bucket_exists;
//       else if (bucket_exists.status !== OK.status) return NOT_FOUND;
//       const object_exists = await this.minio.object.exists(bucket_name, file_name);
//       if (object_exists.err) return object_exists;
//       else if (object_exists.status === OK.status)
//         return { ...CONFLICT, msg: `Object name ${object_name} already exists` };
//       var upload = await this.minio.object.upload(bucket_name, file, object_name, from_source);
//       if (upload.err) return upload;
//       const update = {
//         object_count: bucket.data.object_count + 1,
//         consumption_bytes: bucket.data.consumption_bytes + file_size,
//       };
//       const updated_mongo_bucket = await this.updateBucketById(bucket_id, update);
//       if (updated_mongo_bucket.err) {
//         const res = {
//           ...PARTIAL_UPDATE,
//           msg: `Object ${file_name} created in minio bucket ${bucket_name}. but failed to update mongo bucket ${bucket_id} data - ${updated_mongo_bucket.msg}`,
//         };
//         logError(res);
//         return res;
//       }
//       return DB_UPDATED;
//     } catch (err: any) {
//       return handleError(err);
//     }
//   };
// }
