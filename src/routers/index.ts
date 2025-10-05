import { Router } from "express";
import userRouter from "./userRouter";
import categoryRouter from "./categoryRouter";
import productRouter from "./productRouter";
import orderRouter from "./orderRouter";

const api = Router();

api.use("/users", userRouter);
api.use("/categories", categoryRouter);
api.use("/products", productRouter);
api.use("/orders", orderRouter);

export default api;
