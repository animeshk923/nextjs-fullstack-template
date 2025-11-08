import { prisma } from "@campus-vault/db/client";
import type { Course, Enrollment } from "@campus-vault/db";
import { NotFoundError, ConflictError } from "../errors";
import type { CreateCourseInput, UpdateCourseInput } from "./course.schema";

export class CourseService {
  async findById(id: string): Promise<Course | null> {
    return prisma.course.findUnique({
      where: { id },
      include: {
        enrollments: {
          include: {
            user: {
              select: {
                id: true,
                email: true,
                name: true,
                role: true,
              },
            },
          },
        },
      },
    });
  }

  async findByCode(code: string): Promise<Course | null> {
    return prisma.course.findUnique({
      where: { code },
    });
  }

  async create(data: CreateCourseInput): Promise<Course> {
    const existing = await this.findByCode(data.code);
    if (existing) {
      throw new ConflictError("Course with this code already exists");
    }

    return prisma.course.create({
      data,
    });
  }

  async update(id: string, data: UpdateCourseInput): Promise<Course> {
    const course = await this.findById(id);
    if (!course) {
      throw new NotFoundError("Course", id);
    }

    if (data.code) {
      const existing = await prisma.course.findFirst({
        where: {
          code: data.code,
          NOT: { id },
        },
      });

      if (existing) {
        throw new ConflictError("Course code already in use");
      }
    }

    return prisma.course.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    const course = await this.findById(id);
    if (!course) {
      throw new NotFoundError("Course", id);
    }

    await prisma.course.delete({
      where: { id },
    });
  }

  async list(params: {
    skip?: number;
    take?: number;
    semester?: string;
    year?: number;
  }): Promise<Course[]> {
    return prisma.course.findMany({
      where: {
        semester: params.semester,
        year: params.year,
      },
      skip: params.skip,
      take: params.take,
      orderBy: { createdAt: "desc" },
    });
  }

  async enrollStudent(userId: string, courseId: string): Promise<Enrollment> {
    const existing = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });

    if (existing) {
      throw new ConflictError("Student already enrolled in this course");
    }

    return prisma.enrollment.create({
      data: {
        userId,
        courseId,
        status: "ACTIVE",
      },
    });
  }

  async unenrollStudent(userId: string, courseId: string): Promise<void> {
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });

    if (!enrollment) {
      throw new NotFoundError("Enrollment");
    }

    await prisma.enrollment.delete({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });
  }

  async getStudentEnrollments(userId: string): Promise<Enrollment[]> {
    return prisma.enrollment.findMany({
      where: { userId },
      include: {
        course: true,
      },
    });
  }
}

export const courseService = new CourseService();
