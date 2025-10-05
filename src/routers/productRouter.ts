import { Router } from "express";
import { z } from "zod";
import { validate } from "../middleware/validate";
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
} from "../controllers";

const router = Router();

const idParam = z.object({ id: z.string().min(1) });

const querySchema = z.object({
  categoryId: z.string().min(1).optional(),
});

const createSchema = z.object({
  name: z.string().min(1),
  description: z.string().default(""),
  price: z.number().nonnegative(),
  categoryId: z.string().min(1),
});

const updateSchema = z
  .object({
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    price: z.number().nonnegative().optional(),
    categoryId: z.string().min(1).optional(),
  })
  .refine((d) => Object.keys(d).length > 0, { message: "No fields to update" });

router.get("/", validate({ query: querySchema }), listProducts);
router.get("/:id", validate({ params: idParam }), getProduct);
router.post("/", validate({ body: createSchema }), createProduct);
router.put(
  "/:id",
  validate({ params: idParam, body: updateSchema }),
  updateProduct
);
router.delete("/:id", validate({ params: idParam }), deleteProduct);

export default router;
