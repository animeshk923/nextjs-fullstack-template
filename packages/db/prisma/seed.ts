import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: "admin@campus.edu" },
    update: {},
    create: {
      email: "admin@campus.edu",
      name: "Admin User",
      passwordHash: await hash("admin123", 10),
      role: "ADMIN",
      emailVerified: new Date(),
    },
  });

  // Create instructor
  const instructor = await prisma.user.upsert({
    where: { email: "instructor@campus.edu" },
    update: {},
    create: {
      email: "instructor@campus.edu",
      name: "John Instructor",
      passwordHash: await hash("instructor123", 10),
      role: "INSTRUCTOR",
      emailVerified: new Date(),
    },
  });

  // Create student
  const student = await prisma.user.upsert({
    where: { email: "student@campus.edu" },
    update: {},
    create: {
      email: "student@campus.edu",
      name: "Jane Student",
      passwordHash: await hash("student123", 10),
      role: "STUDENT",
      emailVerified: new Date(),
    },
  });

  // Create courses
  const cs101 = await prisma.course.upsert({
    where: { code: "CS101" },
    update: {},
    create: {
      code: "CS101",
      name: "Introduction to Computer Science",
      description: "Fundamentals of programming and computer science",
      credits: 4,
      semester: "Fall",
      year: 2024,
    },
  });

  const cs201 = await prisma.course.upsert({
    where: { code: "CS201" },
    update: {},
    create: {
      code: "CS201",
      name: "Data Structures and Algorithms",
      description: "Advanced data structures and algorithm design",
      credits: 4,
      semester: "Spring",
      year: 2025,
    },
  });

  // Create enrollments
  await prisma.enrollment.upsert({
    where: {
      userId_courseId: {
        userId: student.id,
        courseId: cs101.id,
      },
    },
    update: {},
    create: {
      userId: student.id,
      courseId: cs101.id,
      status: "ACTIVE",
    },
  });

  // Create sample post
  const post = await prisma.post.create({
    data: {
      title: "Welcome to Campus Vault",
      content: "This is a sample post to demonstrate the platform.",
      authorId: instructor.id,
      courseId: cs101.id,
      published: true,
    },
  });

  // Create sample comment
  await prisma.comment.create({
    data: {
      content: "Great introduction!",
      postId: post.id,
      authorId: student.id,
    },
  });

  // Create tags
  await prisma.tag.createMany({
    data: [
      { name: "Programming" },
      { name: "Computer Science" },
      { name: "Algorithms" },
      { name: "Web Development" },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Seeding completed!");
  console.log({ admin, instructor, student, cs101, cs201 });
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
