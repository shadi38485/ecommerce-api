import { Schema, model, InferSchemaType } from "mongoose";
import { toJSONTransform } from "../utils/toJSON";

const categorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, index: true },
  },
  { timestamps: true }
);

toJSONTransform(categorySchema);

export type CategoryDoc = InferSchemaType<typeof categorySchema> & {
  id: string;
};
export const Category = model("Category", categorySchema);
