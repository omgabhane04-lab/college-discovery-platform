import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ok, err, getUser } from "@/lib/response";
import { reviewSchema, firstError } from "@/validators";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = getUser(req);
  if (!auth) return err("Unauthorized", 401);

  try {
    const { id: collegeId } = await params;
    const body = await req.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) return err(firstError(parsed.error));

    const { content, rating } = parsed.data;

    const college = await db.college.findUnique({ where: { id: collegeId } });
    if (!college) return err("College not found", 404);

    const existing = await db.review.findUnique({
      where: { userId_collegeId: { userId: auth.userId, collegeId } },
    });
    if (existing) return err("You have already reviewed this college", 409);

    const review = await db.review.create({
      data: { content, rating, userId: auth.userId, collegeId },
      include: { user: { select: { name: true } } },
    });

    const avg = await db.review.aggregate({
      where: { collegeId },
      _avg: { rating: true },
    });
    await db.college.update({
      where: { id: collegeId },
      data: { rating: Math.round((avg._avg.rating ?? 0) * 10) / 10 },
    });

    return ok({ review }, 201);
  } catch {
    return err("Internal server error", 500);
  }
}
