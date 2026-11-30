import { Router } from "express";
import { z } from "zod";
import type { Order } from "../../types/index.js";

const router = Router();
const NewOrder = z.object({ userId: z.string(), total: z.number().positive() });

router.post("/", (req, res) => {
  const parsed = NewOrder.safeParse(req.body);
  if (!parsed.success) throw new Error("Invalid order");
  const order: Order = { id: crypto.randomUUID(), ...parsed.data };
  res.status(201).json(order);
});

export default router;
