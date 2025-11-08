import { Router } from "express";
import type { Request, Response } from "express";
import {
  hashPassword,
  verifyPassword,
  createSession,
} from "@campus-vault/auth";
import { userService, CreateUserSchema, LoginSchema } from "@campus-vault/core";

export const authRouter = Router();

// Register
authRouter.post("/register", async (req: Request, res: Response) => {
  try {
    const input = CreateUserSchema.parse(req.body);
    const passwordHash = await hashPassword(input.password);

    const user = await userService.create({
      ...input,
      passwordHash,
    });

    const session = await createSession({
      userId: user.id,
      email: user.email,
      role: user.role,
      sessionId: crypto.randomUUID(),
    });

    res.cookie("session", session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(201).json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

// Login
authRouter.post("/login", async (req: Request, res: Response) => {
  try {
    const input = LoginSchema.parse(req.body);
    const user = await userService.findByEmail(input.email);

    if (!user || !(await verifyPassword(input.password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const session = await createSession({
      userId: user.id,
      email: user.email,
      role: user.role,
      sessionId: crypto.randomUUID(),
    });

    res.cookie("session", session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

// Logout
authRouter.post("/logout", (req: Request, res: Response) => {
  res.clearCookie("session");
  res.json({ message: "Logged out successfully" });
});
