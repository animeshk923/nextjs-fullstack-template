import { SignJWT, jwtVerify } from "jose";
import { z } from "zod";

const SessionPayloadSchema = z.object({
  userId: z.string(),
  email: z.string().email(),
  role: z.enum(["STUDENT", "INSTRUCTOR", "ADMIN"]),
  sessionId: z.string(),
});

export type SessionPayload = z.infer<typeof SessionPayloadSchema>;

const SECRET_KEY = new TextEncoder().encode(
  process.env.AUTH_SECRET || "your-secret-key-min-32-chars-long!!!"
);

const ALGORITHM = "HS256";

export async function createSession(payload: SessionPayload): Promise<string> {
  const token = await new SignJWT(payload as any)
    .setProtectedHeader({ alg: ALGORITHM })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(SECRET_KEY);

  return token;
}

export async function verifySession(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    const validated = SessionPayloadSchema.parse(payload);
    return validated;
  } catch (error) {
    console.error("Session verification failed:", error);
    return null;
  }
}

export async function refreshSession(token: string): Promise<string | null> {
  const payload = await verifySession(token);
  if (!payload) return null;

  return createSession(payload);
}

export function getSessionFromCookie(
  cookieHeader: string | null
): string | null {
  if (!cookieHeader) return null;

  const cookies = cookieHeader.split(";").map((c) => c.trim());
  const sessionCookie = cookies.find((c) => c.startsWith("session="));

  if (!sessionCookie) return null;

  return sessionCookie.split("=")[1];
}
