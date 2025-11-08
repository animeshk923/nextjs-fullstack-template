import { describe, it, expect, beforeEach } from "vitest";
import { UserService } from "../src/user/user.service";
import { NotFoundError, ConflictError } from "../src/errors";

// Mock Prisma client
vi.mock("@campus-vault/db/client", () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      findMany: vi.fn(),
    },
  },
}));

describe("UserService", () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
    vi.clearAllMocks();
  });

  describe("findById", () => {
    it("should return a user when found", async () => {
      const mockUser = {
        id: "1",
        email: "test@example.com",
        name: "Test User",
        role: "STUDENT" as const,
        passwordHash: "hash",
        emailVerified: null,
        image: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const { prisma } = await import("@campus-vault/db/client");
      (prisma.user.findUnique as any).mockResolvedValue(mockUser);

      const result = await userService.findById("1");
      expect(result).toEqual(mockUser);
    });

    it("should return null when user not found", async () => {
      const { prisma } = await import("@campus-vault/db/client");
      (prisma.user.findUnique as any).mockResolvedValue(null);

      const result = await userService.findById("999");
      expect(result).toBeNull();
    });
  });

  describe("create", () => {
    it("should throw ConflictError if email already exists", async () => {
      const { prisma } = await import("@campus-vault/db/client");
      (prisma.user.findUnique as any).mockResolvedValue({
        id: "1",
        email: "test@example.com",
      });

      await expect(
        userService.create({
          email: "test@example.com",
          name: "Test",
          password: "password123",
          role: "STUDENT",
          passwordHash: "hash",
        })
      ).rejects.toThrow(ConflictError);
    });
  });
});
