import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ok, err } from "@/lib/response";

export async function GET(req: NextRequest) {
  try {
    const ids = new URL(req.url).searchParams.getAll("ids");
    if (ids.length < 2 || ids.length > 3) {
      return err("Provide 2 or 3 college IDs");
    }

    const colleges = await db.college.findMany({
      where: { id: { in: ids } },
      include: {
        courses: true,
        _count: { select: { reviews: true } },
      },
    });

    if (colleges.length !== ids.length) return err("One or more colleges not found", 404);

    const ordered = ids.map((id) => colleges.find((c: { id: string }) => c.id === id)!);
    return ok({ colleges: ordered });
  } catch {
    return err("Internal server error", 500);
  }
}
