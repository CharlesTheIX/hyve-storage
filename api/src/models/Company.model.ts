import { Schema, model } from "mongoose";

const model_name = "Company";
const schema = new Schema(
  {
    //auto assigned fields (_id, __v)
    name: {
      type: String,
      unique: true,
      required: [true, "Please provide a name"],
    },

    user_ids: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
        default: [],
      },
    ],

    bucket_ids: [
      {
        type: Schema.Types.ObjectId,
        ref: "Bucket",
        default: [],
      },
    ],

    minio: {
      type: new Schema(
        {
          aliases: {
            type: [String],
            default: [],
          },
        },
        { _id: false, timestamps: true }
      ),
      default: {},
    },
  },
  { timestamps: true }
);

schema.pre("save", async function (next: any) {
  try {
    next();
  } catch (err: any) {
    console.error(`Mongo company pre save error: ${err.message}`);
    next(err);
  }
});

const Model = model(model_name, schema);
export default Model;
