import { Router } from "express";
import { z } from "zod";
import { validate } from "../middleware/validate";
import {
  createUser,
  deleteUser,
  getUser,
  listUsers,
  updateUser,
} from "../controllers";

const router = Router();

const idParam = z.object({ id: z.string().min(1) });

const createSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

const updateSchema = z
  .object({
    name: z.string().min(1).optional(),
    email: z.string().email().optional(),
    password: z.string().min(6).optional(),
  })
  .refine((d) => Object.keys(d).length > 0, { message: "No fields to update" });

router.get("/", listUsers);
router.get("/:id", validate({ params: idParam }), getUser);
router.post("/", validate({ body: createSchema }), createUser);
router.put(
  "/:id",
  validate({ params: idParam, body: updateSchema }),
  updateUser
);
router.delete("/:id", validate({ params: idParam }), deleteUser);

export default router;
