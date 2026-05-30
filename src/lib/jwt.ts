import jwt from "jsonwebtoken";
import type { TokenPayload } from "@/types";

const secret = process.env.JWT_SECRET ?? "dev-secret-change-in-production";

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, secret, { expiresIn: "7d" });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, secret) as TokenPayload;
  } catch {
    return null;
  }
}

export function getTokenFromHeader(header: string | null): string | null {
  if (!header?.startsWith("Bearer ")) return null;
  return header.slice(7);
}
