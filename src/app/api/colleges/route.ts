import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ok, err, getUser } from "@/lib/response";
import { collegeQuerySchema, firstError } from "@/validators";

export async function GET(req: NextRequest) {
  try {
    const params = Object.fromEntries(new URL(req.url).searchParams.entries());
    const parsed = collegeQuerySchema.safeParse(params);
    if (!parsed.success) return err(firstError(parsed.error));

    const { search, state, type, minFees, maxFees, minRating, sortBy, page, limit } = parsed.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
        { state: { contains: search, mode: "insensitive" } },
      ];
    }
    if (state) where.state = { equals: state, mode: "insensitive" };
    if (type) where.type = { equals: type, mode: "insensitive" };
    if (minFees || maxFees) {
      where.totalFees = {};
      if (minFees) where.totalFees.gte = minFees;
      if (maxFees) where.totalFees.lte = maxFees;
    }
    if (minRating) where.rating = { gte: minRating };

    const orderBy =
      sortBy === "fees_asc" ? { totalFees: "asc" as const }
      : sortBy === "fees_desc" ? { totalFees: "desc" as const }
      : sortBy === "name" ? { name: "asc" as const }
      : { rating: "desc" as const };

    const [colleges, total] = await Promise.all([
      db.college.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true, name: true, slug: true, location: true, state: true,
          type: true, rating: true, totalFees: true, coursesOffered: true,
          placements: true, imageUrl: true,
          _count: { select: { reviews: true, savedBy: true } },
        },
      }),
      db.college.count({ where }),
    ]);

    const auth = getUser(req);
    let savedIds: Set<string> = new Set();
    if (auth) {
      const saved = await db.savedCollege.findMany({
        where: { userId: auth.userId },
        select: { collegeId: true },
      });
      savedIds = new Set((saved as { collegeId: string }[]).map((s) => s.collegeId));
    }

    const result = (colleges as Array<Record<string, unknown> & { id: string }>).map((c) => ({ ...c, isSaved: savedIds.has(c.id) }));
    return ok({ colleges: result, total, page, totalPages: Math.ceil(total / limit) });
  } catch {
    return err("Internal server error", 500);
  }
}
