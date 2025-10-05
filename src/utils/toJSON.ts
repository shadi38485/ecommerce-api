import { Schema } from "mongoose";

/**
 * toJSONTransform: _id → id، حذف __v و فیلدهای حساس
 * @param removeFields فهرست فیلدهایی که باید حذف شوند (مثلاً ['password'])
 */
export function toJSONTransform(schema: Schema, removeFields: string[] = []) {
  schema.set("toJSON", {
    virtuals: true,
    versionKey: false,
    transform: (_doc, ret) => {
      ret.id = ret._id?.toString();
      delete ret._id;
      for (const f of removeFields) delete ret[f];
      return ret;
    },
  });
}
