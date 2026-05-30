import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ok, err, getUser } from "@/lib/response";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const college = await db.college.findFirst({
      where: { OR: [{ id }, { slug: id }] },
      include: {
        courses: true,
        reviews: {
          include: { user: { select: { name: true } } },
          orderBy: { createdAt: "desc" },
          take: 30,
        },
        _count: { select: { savedBy: true, reviews: true } },
      },
    });

    if (!college) return err("College not found", 404);

    const auth = getUser(req);
    let isSaved = false;
    if (auth) {
      const saved = await db.savedCollege.findUnique({
        where: { userId_collegeId: { userId: auth.userId, collegeId: college.id } },
      });
      isSaved = !!saved;
    }

    return ok({ college: { ...college, isSaved } });
  } catch {
    return err("Internal server error", 500);
  }
}
