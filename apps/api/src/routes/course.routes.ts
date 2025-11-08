import { Router } from "express";
import type { Request, Response } from "express";
import {
  courseService,
  CreateCourseSchema,
  UpdateCourseSchema,
} from "@campus-vault/core";

export const courseRouter = Router();

// List courses
courseRouter.get("/", async (req: Request, res: Response) => {
  try {
    const courses = await courseService.list({
      skip: req.query.skip ? Number(req.query.skip) : undefined,
      take: req.query.take ? Number(req.query.take) : undefined,
      semester: req.query.semester as string | undefined,
      year: req.query.year ? Number(req.query.year) : undefined,
    });

    res.json({ courses });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Get course by ID
courseRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const course = await courseService.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.json({ course });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Create course
courseRouter.post("/", async (req: Request, res: Response) => {
  try {
    const input = CreateCourseSchema.parse(req.body);
    const course = await courseService.create(input);

    res.status(201).json({ course });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

// Update course
courseRouter.patch("/:id", async (req: Request, res: Response) => {
  try {
    const input = UpdateCourseSchema.parse(req.body);
    const course = await courseService.update(req.params.id, input);

    res.json({ course });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

// Delete course
courseRouter.delete("/:id", async (req: Request, res: Response) => {
  try {
    await courseService.delete(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

// Enroll student
courseRouter.post("/:id/enroll", async (req: Request, res: Response) => {
  try {
    const enrollment = await courseService.enrollStudent(
      req.body.userId,
      req.params.id
    );

    res.status(201).json({ enrollment });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

// Unenroll student
courseRouter.delete(
  "/:id/enroll/:userId",
  async (req: Request, res: Response) => {
    try {
      await courseService.unenrollStudent(req.params.userId, req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  }
);
