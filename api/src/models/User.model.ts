import { Schema, model } from "mongoose";

const model_name = "User";
const schema = new Schema(
  {
    //auto assigned fields (_id, __v)
    first_name: {
      type: String,
      required: [true, "Please provide a first name"],
    },

    last_name: {
      type: String,
      required: [true, "Please provide a last name"],
    },

    username: {
      type: String,
      unique: true,
      required: [true, "Please provide a username"],
    },

    permissions: {
      type: [Number],
      enum: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      default: [1],
    },

    company_id: {
      type: Schema.Types.ObjectId,
      ref: "Company",
    },

    invitations: {
      type: [Schema.Types.ObjectId],
      ref: "Invitation",
    },

    minio: {
      type: new Schema(
        {
          user: {
            access_key: { type: String, default: "" },
            secret_key: { type: String, default: "" },
          },
        },
        { _id: false, timestamps: true }
      ),
    },
  },
  { timestamps: true }
);

schema.pre("save", async function (next: any) {
  try {
    next();
  } catch (err: any) {
    console.error(`Mongo user pre save error: ${err.message}`);
    next(err);
  }
});

const Model = model(model_name, schema);
export default Model;
