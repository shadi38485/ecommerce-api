import { Request, Response } from "express";
import { User } from "../models";

export const listUsers = async (_req: Request, res: Response) => {
  // بدون lean تا toJSONTransform اجرا شود
  const docs = await User.find();
  return res.json({ data: docs.map((d) => d.toJSON()) });
};

export const getUser = async (req: Request, res: Response) => {
  const doc = await User.findById(req.params.id);
  if (!doc) return res.status(404).json({ error: "NOT_FOUND" });
  return res.json({ data: doc.toJSON() });
};

export const createUser = async (req: Request, res: Response) => {
  // ایمیل یکتا
  const exists = await User.findOne({ email: req.body.email });
  if (exists) return res.status(409).json({ error: "EMAIL_EXISTS" });

  const created = await User.create(req.body);
  return res.status(201).json({ data: created.toJSON() });
};

export const updateUser = async (req: Request, res: Response) => {
  // جلوگیری از تکراری شدن ایمیل در آپدیت
  if (req.body.email) {
    const duplicate = await User.findOne({
      email: req.body.email,
      _id: { $ne: req.params.id },
    });
    if (duplicate) return res.status(409).json({ error: "EMAIL_EXISTS" });
  }

  const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!updated) return res.status(404).json({ error: "NOT_FOUND" });

  return res.json({ data: updated.toJSON() });
};

export const deleteUser = async (req: Request, res: Response) => {
  const del = await User.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({ error: "NOT_FOUND" });
  return res.status(204).send();
};
