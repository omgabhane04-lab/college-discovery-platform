import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ok, err, getUser } from "@/lib/response";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = getUser(req);
  if (!auth) return err("Unauthorized", 401);

  try {
    const { id: collegeId } = await params;
    const college = await db.college.findUnique({ where: { id: collegeId } });
    if (!college) return err("College not found", 404);

    const existing = await db.savedCollege.findUnique({
      where: { userId_collegeId: { userId: auth.userId, collegeId } },
    });

    if (existing) {
      await db.savedCollege.delete({ where: { id: existing.id } });
      return ok({ saved: false });
    }

    await db.savedCollege.create({ data: { userId: auth.userId, collegeId } });
    return ok({ saved: true });
  } catch {
    return err("Internal server error", 500);
  }
}
