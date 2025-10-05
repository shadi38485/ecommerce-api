import { Request, Response } from "express";
import { Order, Product, User } from "../models";

type OrderProduct = { productId: string; quantity: number };

async function computeTotal(items: OrderProduct[]) {
  const ids = items.map((i) => i.productId);
  const products = await Product.find({ _id: { $in: ids } });
  if (products.length !== ids.length)
    return { ok: false, error: "INVALID_PRODUCT" as const, total: 0 };

  const prices = new Map(products.map((p) => [p.id, p.price]));
  let total = 0;
  for (const it of items) {
    const price = prices.get(it.productId);
    if (price == null)
      return { ok: false, error: "INVALID_PRODUCT" as const, total: 0 };
    total += price * it.quantity;
  }

  // رُند دو رقم اعشار
  const rounded = Math.round((total + Number.EPSILON) * 100) / 100;
  return { ok: true as const, total: rounded };
}

export const listOrders = async (_req: Request, res: Response) => {
  // بدون lean تا toJSONTransform اجرا شود
  const docs = await Order.find();
  return res.json({ data: docs.map((d) => d.toJSON()) });
};

export const getOrder = async (req: Request, res: Response) => {
  const doc = await Order.findById(req.params.id);
  if (!doc) return res.status(404).json({ error: "NOT_FOUND" });
  return res.json({ data: doc.toJSON() });
};

export const createOrder = async (req: Request, res: Response) => {
  // FR017: userId باید معتبر باشد
  const user = await User.findById(req.body.userId);
  if (!user) return res.status(400).json({ error: "INVALID_USER" });

  // FR018: total از قیمت فعلی محصولات × quantity
  const items: OrderProduct[] = req.body.products || [];
  const calc = await computeTotal(items);
  if (!calc.ok) return res.status(400).json({ error: calc.error });

  const created = await Order.create({
    userId: req.body.userId,
    products: items,
    total: calc.total,
  });
  return res.status(201).json({ data: created.toJSON() });
};

export const updateOrder = async (req: Request, res: Response) => {
  if (req.body.userId) {
    const user = await User.findById(req.body.userId);
    if (!user) return res.status(400).json({ error: "INVALID_USER" });
  }

  let update: any = { ...req.body };

  if (req.body.products) {
    const items: OrderProduct[] = req.body.products;
    const calc = await computeTotal(items);
    if (!calc.ok) return res.status(400).json({ error: calc.error });
    update.total = calc.total;
  }

  const updated = await Order.findByIdAndUpdate(req.params.id, update, {
    new: true,
  });
  if (!updated) return res.status(404).json({ error: "NOT_FOUND" });
  return res.json({ data: updated.toJSON() });
};

export const deleteOrder = async (req: Request, res: Response) => {
  const del = await Order.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({ error: "NOT_FOUND" });
  return res.status(204).send();
};
