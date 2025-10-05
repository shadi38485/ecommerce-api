import { Schema, model } from "mongoose";

// زیر‌اسکیما برای آیتم‌های سفارش
const orderItemSchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  {
    _id: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret) => {
        // id قابل enumerable و حذف _id بدون ارور TS
        Object.defineProperty(ret, "id", {
          value: String(ret._id),
          enumerable: true,
        });
        Reflect.deleteProperty(ret, "_id");
        return ret;
      },
    },
  }
);

const orderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    products: [orderItemSchema],
    total: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

// خروجی ریشه: _id -> id و حذف __v، بدون any و بدون delete مستقیم
orderSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    Object.defineProperty(ret, "id", {
      value: String(ret._id),
      enumerable: true,
    });
    Reflect.deleteProperty(ret, "_id");
    return ret;
  },
});

export const Order = model("Order", orderSchema);
