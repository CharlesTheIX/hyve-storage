import Company from "./Company";
import HyveError from "./HyveError";
import Validation from "./Validation";
import Model from "../../models/User.model";
import mongoose, { isValidObjectId } from "mongoose";
import applyMongoFilters from "../applyMongoFilters";
import { BAD, CONFLICT, DB_UPDATED, NO_CONTENT, NOT_FOUND, OK } from "../../globals";

export type UserDoc = MongoDoc & {
  username: string;
  last_name: string;
  first_name: string;
  company_id: string;
  permissions: number[];
  invitations: string[];
  minio: Partial<{ user: { access_key: string; secret_key: string } }>;
};

type Res = Promise<ApiResponse>;

export default class User {
  private _company: Company;

  private constructor() {
    this._company = Company.init();
  }

  // Statics ------------------------------------------------------------------
  public static init = (): User => new User();

  // Methods ------------------------------------------------------------------
  public create = async (data: Partial<UserDoc>): Res => {
    try {
      const { username, first_name, last_name, permissions = [1], company_id, minio } = data;
      var val: SimpleError = Validation.isValidUsername(username || "");
      if (val.err) return { ...BAD, msg: val.msg };
      val = Validation.isValidName(first_name || "");
      if (val.err) return { ...BAD, msg: val.msg };
      val = Validation.isValidName(last_name || "");
      if (val.err) return { ...BAD, msg: val.msg };

      const existing_doc = await this.exists(username || "");
      if (existing_doc.err) return existing_doc;
      if (existing_doc.status === OK.status) return { ...CONFLICT, msg: "Username already exists" };

      if (company_id) {
        const company = await this._company.get(company_id);
        if (company.err) return company;
      }

      const new_doc = await new Model({ username, first_name, last_name, permissions, company_id, minio }).save();
      if (!new_doc) throw new Error("User not created");
      return DB_UPDATED;
    } catch (err: any) {
      return HyveError.handle(err);
    }
  };

  public exists = async (username: string): Res => {
    try {
      const val = Validation.isValidUsername(username);
      if (val.err) return { ...BAD, msg: val.msg || "" };
      const data = !!(await Model.findOne({ username }).select({ _id: 1 }).lean().exec());
      if (!data) return { ...NO_CONTENT, msg: `User ${username} could not be found` };
      return { ...OK, data, msg: `User ${username} found` };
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
      if (!data) return { ...NOT_FOUND, msg: `User ${_id} could not be found` };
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

  //TODO: Placeholder functions / route
  public login = async (username: string, password: string, filters?: Partial<ApiFilters>): Res => {
    try {
      const query = Model.findOne({ username });
      const data = await applyMongoFilters(query, filters).lean().exec();
      if (!data) return { ...NOT_FOUND, msg: `User ${username} could not be found` };
      return { ...OK, data };
    } catch (err: any) {
      return HyveError.handle(err);
    }
  };

  public remove = async (_id: string): Res => {
    try {
      if (!isValidObjectId(_id)) return { ...BAD, msg: "Invalid _id" };
      const user = await this.get(_id);
      if (user.err) return user;
      const object_id = new mongoose.Types.ObjectId(_id);
      const deleted_doc = await Model.findByIdAndDelete(object_id).exec();
      if (!deleted_doc) throw new Error(`User ${_id} not deleted`);
      return { ...DB_UPDATED, msg: `User ${_id} removed successfully` };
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

  public update = async (_id: string, data: Partial<UserDoc>, filters?: Partial<ApiFilters>): Res => {
    try {
      if (!isValidObjectId(_id)) return { ...BAD, msg: "Invalid _id" };
      const existing_doc = await this.get(_id);
      if (existing_doc.err) return existing_doc;

      const now = new Date();
      const object_id = new mongoose.Types.ObjectId(_id);
      const params: any = { $set: { updatedAt: now }, $unset: {} };

      if (data.first_name) {
        var val = Validation.isValidName(data.first_name || "");
        if (val.err) return { ...BAD, msg: val.msg };
        params.$set["first_name"] = data.first_name;
      }

      if (data.last_name) {
        var val = Validation.isValidName(data.last_name || "");
        if (val.err) return { ...BAD, msg: val.msg };
        params.$set["last_name"] = data.last_name;
      }

      if (data.company_id) {
        if (data.company_id === "") {
          params.$unset["company_id"];
          //remove user from company
        } else {
          const company = await this._company.get(data.company_id);
          if (company.err) return company;
          //remove user from company
          params.$set["company_id"] = data.company_id;
        }
      }

      if (data.permissions) {
        if (data.permissions.length === 0) params.$unset["permissions"];
        else params.$set["permissions"] = data.permissions;
      }

      if (data.minio) {
        if (Object.keys(data.minio).length === 0) params.$unset["minio"];
        else if (data.minio.user) {
          var val = { err: false, msg: "" };
          if (!data.minio.user.access_key || !data.minio.user.secret_key) return { ...BAD, msg: "minio user contains an invalid property" };
          params.$set["minio"] = { user: { ...data.minio.user }, updateAt: now };
        }
      }

      const query = Model.findByIdAndUpdate(object_id, params, { new: true });
      const updated_doc = await applyMongoFilters(query, filters).lean().exec();
      if (!updated_doc) throw new Error("User not updated");
      return NO_CONTENT;
    } catch (err: any) {
      return HyveError.handle(err);
    }
  };
}
