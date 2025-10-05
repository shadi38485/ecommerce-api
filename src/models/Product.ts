import { Schema, model, InferSchemaType, Types } from "mongoose";
import { toJSONTransform } from "../utils/toJSON";

const productSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
  },
  { timestamps: true }
);

toJSONTransform(productSchema);

export type ProductDoc = InferSchemaType<typeof productSchema> & {
  id: string;
  categoryId: Types.ObjectId;
};
export const Product = model("Product", productSchema);
