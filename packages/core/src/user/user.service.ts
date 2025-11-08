import { prisma } from "@campus-vault/db/client";
import type { User } from "@campus-vault/db";
import { NotFoundError, ConflictError } from "../errors";
import type { CreateUserInput, UpdateUserInput } from "./user.schema";

export class UserService {
  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { id },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async create(
    data: CreateUserInput & { passwordHash: string }
  ): Promise<User> {
    const existing = await this.findByEmail(data.email);
    if (existing) {
      throw new ConflictError("User with this email already exists");
    }

    const { password, ...userData } = data as any;

    return prisma.user.create({
      data: userData,
    });
  }

  async update(id: string, data: UpdateUserInput): Promise<User> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundError("User", id);
    }

    if (data.email) {
      const existing = await prisma.user.findFirst({
        where: {
          email: data.email,
          NOT: { id },
        },
      });

      if (existing) {
        throw new ConflictError("Email already in use");
      }
    }

    return prisma.user.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundError("User", id);
    }

    await prisma.user.delete({
      where: { id },
    });
  }

  async list(params: {
    skip?: number;
    take?: number;
    role?: User["role"];
  }): Promise<User[]> {
    return prisma.user.findMany({
      where: params.role ? { role: params.role } : undefined,
      skip: params.skip,
      take: params.take,
      orderBy: { createdAt: "desc" },
    });
  }
}

export const userService = new UserService();
