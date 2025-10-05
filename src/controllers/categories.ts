import { Request, Response } from "express";
import { Category } from "../models";

export const listCategories = async (_req: Request, res: Response) => {
  // بدون lean تا toJSONTransform اجرا شود
  const docs = await Category.find();
  return res.json({ data: docs.map((d) => d.toJSON()) });
};

export const getCategory = async (req: Request, res: Response) => {
  const doc = await Category.findById(req.params.id);
  if (!doc) return res.status(404).json({ error: "NOT_FOUND" });
  return res.json({ data: doc.toJSON() });
};

export const createCategory = async (req: Request, res: Response) => {
  const exists = await Category.findOne({ name: req.body.name });
  if (exists) return res.status(409).json({ error: "CATEGORY_EXISTS" });

  const created = await Category.create(req.body);
  return res.status(201).json({ data: created.toJSON() });
};

export const updateCategory = async (req: Request, res: Response) => {
  if (req.body.name) {
    const dup = await Category.findOne({
      name: req.body.name,
      _id: { $ne: req.params.id },
    });
    if (dup) return res.status(409).json({ error: "CATEGORY_EXISTS" });
  }

  const updated = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!updated) return res.status(404).json({ error: "NOT_FOUND" });

  return res.json({ data: updated.toJSON() });
};

export const deleteCategory = async (req: Request, res: Response) => {
  const del = await Category.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({ error: "NOT_FOUND" });
  return res.status(204).send();
};
