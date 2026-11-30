import { Router } from "express";
import { z } from "zod";
import { AppError } from "../../errors/AppError.js";

const router = Router();
const NewUser = z.object({ name: z.string(), email: z.string().email() });

router.post("/", (req, res) => {
  const parsed = NewUser.safeParse(req.body);
  if (!parsed.success) throw new AppError("INVALID_USER", 400);
  res.status(201).json(parsed.data);
});

export default router;
