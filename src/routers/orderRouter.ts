import { Router } from "express";
import { z } from "zod";
import { validate } from "../middleware/validate";
import {
  createOrder,
  deleteOrder,
  getOrder,
  listOrders,
  updateOrder,
} from "../controllers";

const router = Router();

const idParam = z.object({ id: z.string().min(1) });

const orderItem = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive(),
});

const createSchema = z.object({
  userId: z.string().min(1),
  products: z.array(orderItem).min(1),
});

const updateSchema = z
  .object({
    userId: z.string().min(1).optional(),
    products: z.array(orderItem).min(1).optional(),
  })
  .refine((d) => Object.keys(d).length > 0, { message: "No fields to update" });

router.get("/", listOrders);
router.get("/:id", validate({ params: idParam }), getOrder);
router.post("/", validate({ body: createSchema }), createOrder);
router.put(
  "/:id",
  validate({ params: idParam, body: updateSchema }),
  updateOrder
);
router.delete("/:id", validate({ params: idParam }), deleteOrder);

export default router;
