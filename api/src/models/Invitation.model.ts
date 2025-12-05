import { Schema, model } from "mongoose";

const model_name = "Invitation";
const schema = new Schema(
  {
    //auto assigned fields (_id, __v)
    for: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    from: {
      type: Schema.Types.ObjectId,
      ref: "Company",
    },
  },
  { timestamps: true }
);

schema.pre("save", async function (next: any) {
  try {
    next();
  } catch (err: any) {
    console.error(`Mongo invitation pre save error: ${err.message}`);
    next(err);
  }
});

const Model = model(model_name, schema);
export default Model;
