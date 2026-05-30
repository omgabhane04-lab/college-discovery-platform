import { NextRequest, NextResponse } from "next/server";
import { getTokenFromHeader, verifyToken } from "./jwt";
import { TokenPayload } from "@/types";

export function ok<T>(data: T, status = 200) {
  return NextResponse.json({ data }, { status });
}

export function err(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function getUser(req: NextRequest): TokenPayload | null {
  const token = getTokenFromHeader(req.headers.get("authorization"));
  if (!token) return null;
  return verifyToken(token);
}
