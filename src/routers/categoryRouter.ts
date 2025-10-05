import { Router } from "express";
import { z } from "zod";
import { validate } from "../middleware/validate";
import {
  createCategory,
  deleteCategory,
  getCategory,
  listCategories,
  updateCategory,
} from "../controllers";

const router = Router();

const idParam = z.object({ id: z.string().min(1) });

const createSchema = z.object({
  name: z.string().min(1),
});

const updateSchema = z.object({
  name: z.string().min(1),
});

router.get("/", listCategories);
router.get("/:id", validate({ params: idParam }), getCategory);
router.post("/", validate({ body: createSchema }), createCategory);
router.put(
  "/:id",
  validate({ params: idParam, body: updateSchema }),
  updateCategory
);
router.delete("/:id", validate({ params: idParam }), deleteCategory);

export default router;
