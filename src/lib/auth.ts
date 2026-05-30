import { NextRequest } from "next/server";
import { verifyToken, getTokenFromHeader } from "./jwt";
import type { TokenPayload } from "@/types";

export function getRequestUser(req: NextRequest): TokenPayload | null {
  const token = getTokenFromHeader(req.headers.get("authorization"));
  if (!token) return null;
  return verifyToken(token);
}
