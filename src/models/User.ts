import { Schema, model, InferSchemaType } from "mongoose";
import { toJSONTransform } from "../utils/toJSON";

const userSchema = new Schema(
  {
    name: { type: String, default: "" },
    email: { type: String, unique: true, index: true, required: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

toJSONTransform(userSchema, ["password"]);

export type UserDoc = InferSchemaType<typeof userSchema> & { id: string };
export const User = model("User", userSchema);
