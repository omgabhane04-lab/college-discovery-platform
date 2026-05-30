import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ok, err, getUser } from "@/lib/response";

export async function GET(req: NextRequest) {
  const auth = getUser(req);
  if (!auth) return err("Unauthorized", 401);

  try {
    const user = await db.user.findUnique({
      where: { id: auth.userId },
      select: { id: true, name: true, email: true, createdAt: true },
    });
    if (!user) return err("User not found", 404);
    return ok({ user });
  } catch {
    return err("Internal server error", 500);
  }
}
