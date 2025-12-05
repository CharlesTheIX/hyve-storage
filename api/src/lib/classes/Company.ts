import HyveError from "./HyveError";
import Validation from "./Validation";
import Model from "../../models/Company.model";
import mongoose, { isValidObjectId } from "mongoose";
import applyMongoFilters from "../applyMongoFilters";
import { BAD, CONFLICT, DB_UPDATED, NO_CONTENT, NOT_FOUND, OK } from "../../globals";

export type CompanyDoc = MongoDoc & {
  name: string;
  user_ids: string[];
  bucket_ids: string[];
  minio: Partial<MongoTimestamp & { aliases: string[] }>;
};

type Res = Promise<ApiResponse>;

export default class Company {
  private constructor() {}

  // Statics ------------------------------------------------------------------
  public static init = (): Company => new Company();

  // Methods ------------------------------------------------------------------
  public create = async (data: Partial<CompanyDoc>): Res => {
    try {
      const { name = "", user_ids = [], bucket_ids = [], minio } = data;
      var val: SimpleError = Validation.isValidCompanyName(name);
      if (val.err) return { ...BAD, msg: val.msg };

      const existing_doc = await this.exists(name || "");
      if (existing_doc.err) return existing_doc;
      if (existing_doc.status === OK.status) return { ...CONFLICT, msg: "Company name already exists" };

      val = { err: false, msg: "" };
      user_ids.forEach((i) => {
        if (val.err) return;
        if (!isValidObjectId(i)) val.err = true;
        //TODO create a check to see if the user exists
      });
      if (val.err) return { ...BAD, msg: "user_ids contains an invalid id or a user_id that does not exist" };
      val = { err: false, msg: "" };
      bucket_ids.forEach((i) => {
        if (val.err) return;
        if (!isValidObjectId(i)) val.err = true;
        //TODO create a check to see if the bucket exists
      });
      if (val.err) return { ...BAD, msg: "bucket_ids contains an invalid id or a bucket_id that does not exist" };

      if (minio && minio.aliases) {
        val = { err: false, msg: "" };
        minio.aliases.forEach((i) => {
          if (val.err) return;
          if (!Validation.isValidUsername(i)) val.err = true; //TODO update this with a alias validation check
        });
      }
      if (val.err) return { ...BAD, msg: "minio aliases contains an invalid alias" };
      const new_doc = await new Model({ name, user_ids }).save();
      if (!new_doc) throw new Error("Company not created");
      return DB_UPDATED;
    } catch (err: any) {
      return HyveError.handle(err);
    }
  };

  public exists = async (name: string): Res => {
    try {
      const val = Validation.isValidUsername(name); //TODO: update this validation
      if (val.err) return { ...BAD, msg: val.msg || "" };
      const data = !!(await Model.findOne({ name }).select({ _id: 1 }).lean().exec());
      if (!data) return { ...NO_CONTENT, msg: `Company ${name} could not be found` };
      return { ...OK, data, msg: `Company ${name} found` };
    } catch (err: any) {
      return HyveError.handle(err);
    }
  };

  public get = async (_id: string, filters?: Partial<ApiFilters>): Res => {
    try {
      if (!isValidObjectId(_id)) return { ...BAD, msg: "Invalid _id" };
      const object_id = new mongoose.Types.ObjectId(_id);
      const query = Model.findById(object_id);
      const data = await applyMongoFilters(query, filters).lean().exec();
      if (!data) return { ...NOT_FOUND, msg: `Company ${_id} could not be found` };
      return { ...OK, data };
    } catch (err: any) {
      return HyveError.handle(err);
    }
  };

  public getAll = async (filters?: Partial<ApiFilters>): Res => {
    try {
      const query = Model.find();
      const data = await applyMongoFilters(query, filters).lean().exec();
      if (data.length === 0) return NO_CONTENT;
      const total = await Model.countDocuments();
      return { ...OK, data, meta: { total } };
    } catch (err: any) {
      return HyveError.handle(err);
    }
  };

  public remove = async (_id: string): Res => {
    try {
      if (!isValidObjectId(_id)) return { ...BAD, msg: "Invalid _id" };
      const company = await this.get(_id, { fields: ["user_ids", "bucket_ids"] });
      if (company.err) return company;
      const data = company.data;
      if (data.user_ids.length > 0) return { ...CONFLICT, msg: `Company ${_id} cannot be removed whilst is has associated users` };
      else if (data.bucket_ids.length > 0) return { ...CONFLICT, msg: `Company ${_id} cannot be removed whilst is has associated buckets` };
      else if (data.minio?.aliases && data.minio?.aliases.length > 0)
        return { ...CONFLICT, msg: `Company ${_id} cannot be removed whilst is has associated minio aliases` };
      const object_id = new mongoose.Types.ObjectId(_id);
      const deleted_doc = await Model.findByIdAndDelete(object_id).exec();
      if (!deleted_doc) throw new Error(`Company ${_id} not deleted`);
      return { ...DB_UPDATED, msg: `Company ${_id} removed successfully` };
    } catch (err: any) {
      return HyveError.handle(err);
    }
  };

  public removeAll = async (): Res => {
    try {
      await Model.deleteMany({}).exec();
      return NO_CONTENT;
    } catch (err: any) {
      return HyveError.handle(err);
    }
  };

  public update = async (_id: string, data: Partial<CompanyDoc>, filters?: Partial<ApiFilters>): Res => {
    try {
      if (!isValidObjectId(_id)) return { ...BAD, msg: "Invalid _id" };
      const existing_doc = await this.get(_id);
      if (existing_doc.err) return existing_doc;
      const now = new Date();
      const object_id = new mongoose.Types.ObjectId(_id);
      const params: any = { $set: { updatedAt: now }, $unset: {} };

      if (data.name) {
        const val: SimpleError = Validation.isValidCompanyName(data.name);
        if (val.err) return { ...BAD, msg: val.msg };
        const existing_doc = await this.exists(data.name || "");
        if (existing_doc.err) return existing_doc;
        if (existing_doc.status === OK.status) return { ...CONFLICT, msg: "Company name already exists" };
        else params.$set.name = data.name;
      }

      if (data.user_ids) {
        const new_user_ids: mongoose.Types.ObjectId[] = [];
        const val: SimpleError = { err: false, msg: "" };
        data.user_ids.forEach((i) => {
          if (val.err) return;
          if (!isValidObjectId(i)) return (val.err = true);
          //TODO create a check to see if the user exists
          const object_id = new mongoose.Types.ObjectId(i);
          new_user_ids.push(object_id);
        });
        if (val.err) return { ...BAD, msg: "user_ids contains an invalid id or a user_id that does not exist" };
        params.$set.user_ids = new_user_ids;
      }

      if (data.bucket_ids) {
        const new_bucket_ids: mongoose.Types.ObjectId[] = [];
        const val: SimpleError = { err: false, msg: "" };
        data.bucket_ids.forEach((i) => {
          if (val.err) return;
          if (!isValidObjectId(i)) return (val.err = true);
          //TODO create a check to see if the bucket exists
          const object_id = new mongoose.Types.ObjectId(i);
          new_bucket_ids.push(object_id);
        });
        if (val.err) return { ...BAD, msg: "bucket_ids contains an invalid id or a bucket_id that does not exist" };
        params.$set.bucket_ids = new_bucket_ids;
      }

      if (data.minio) {
        if (data.minio.aliases) {
          var val = { err: false, msg: "" };
          data.minio.aliases.forEach((i) => {
            if (val.err) return;
            if (!Validation.isValidUsername(i)) val.err = true; //TODO update this with a alias validation check
          });
          if (val.err) return { ...BAD, msg: "minio aliases contains an invalid alias" };
          params.$set.minio = { aliases: data.minio.aliases, updateAt: now };
        }
      }

      const query = Model.findByIdAndUpdate(object_id, params, { new: true });
      const updated_doc = await applyMongoFilters(query, filters).lean().exec();
      if (!updated_doc) throw new Error("Company not updated");
      return NO_CONTENT;
    } catch (err: any) {
      return HyveError.handle(err);
    }
  };
}
