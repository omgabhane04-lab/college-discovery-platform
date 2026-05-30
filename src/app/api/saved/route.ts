import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ok, err, getUser } from "@/lib/response";

export async function GET(req: NextRequest) {
  const auth = getUser(req);
  if (!auth) return err("Unauthorized", 401);

  try {
    const saved = await db.savedCollege.findMany({
      where: { userId: auth.userId },
      include: {
        college: {
          select: {
            id: true, name: true, slug: true, location: true, state: true,
            type: true, rating: true, totalFees: true, coursesOffered: true,
            placements: true, imageUrl: true,
            _count: { select: { reviews: true, savedBy: true } },
          },
        },
      },
      orderBy: { savedAt: "desc" },
    });

    const colleges = saved.map((s: { college: object }) => ({ ...(s.college as Record<string, unknown>), isSaved: true }));
    return ok({ colleges });
  } catch {
    return err("Internal server error", 500);
  }
}
