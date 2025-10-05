import { Request, Response } from "express";
import { Category, Product } from "../models";

export const listProducts = async (req: Request, res: Response) => {
  const filter: any = {};
  if (req.query.categoryId) filter.categoryId = req.query.categoryId;

  // بدون lean تا toJSONTransform اجرا شود
  const docs = await Product.find(filter);
  return res.json({ data: docs.map((d) => d.toJSON()) });
};

export const getProduct = async (req: Request, res: Response) => {
  const doc = await Product.findById(req.params.id);
  if (!doc) return res.status(404).json({ error: "NOT_FOUND" });
  return res.json({ data: doc.toJSON() });
};

export const createProduct = async (req: Request, res: Response) => {
  // FR016: categoryId باید معتبر باشد
  const cat = await Category.findById(req.body.categoryId);
  if (!cat) return res.status(400).json({ error: "INVALID_CATEGORY" });

  const created = await Product.create(req.body);
  return res.status(201).json({ data: created.toJSON() });
};

export const updateProduct = async (req: Request, res: Response) => {
  if (req.body.categoryId) {
    const cat = await Category.findById(req.body.categoryId);
    if (!cat) return res.status(400).json({ error: "INVALID_CATEGORY" });
  }

  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!updated) return res.status(404).json({ error: "NOT_FOUND" });
  return res.json({ data: updated.toJSON() });
};

export const deleteProduct = async (req: Request, res: Response) => {
  const del = await Product.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({ error: "NOT_FOUND" });
  return res.status(204).send();
};
