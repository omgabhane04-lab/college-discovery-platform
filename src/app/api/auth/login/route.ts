import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { signToken } from "@/lib/jwt";
import { ok, err } from "@/lib/response";
import { loginSchema, firstError } from "@/validators";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) return err(firstError(parsed.error));

    const { email, password } = parsed.data;
    const user = await db.user.findUnique({ where: { email } });
    if (!user) return err("Invalid credentials", 401);

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return err("Invalid credentials", 401);

    const token = signToken({ userId: user.id, email: user.email });
    const safeUser = Object.fromEntries(Object.entries(user).filter(([k]) => k !== "password"));
    return ok({ user: safeUser, token });
  } catch {
    return err("Internal server error", 500);
  }
}
