import { Router } from "express";
import type { Request, Response } from "express";
import { userService, UpdateUserSchema } from "@campus-vault/core";

export const userRouter = Router();

// List users
userRouter.get("/", async (req: Request, res: Response) => {
  try {
    const users = await userService.list({
      skip: req.query.skip ? Number(req.query.skip) : undefined,
      take: req.query.take ? Number(req.query.take) : undefined,
    });

    res.json({ users });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Get user by ID
userRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const user = await userService.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Update user
userRouter.patch("/:id", async (req: Request, res: Response) => {
  try {
    const input = UpdateUserSchema.parse(req.body);
    const user = await userService.update(req.params.id, input);

    res.json({ user });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

// Delete user
userRouter.delete("/:id", async (req: Request, res: Response) => {
  try {
    await userService.delete(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});
