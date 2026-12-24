import { randomBytes } from "node:crypto";
import type { Req, Res } from "./_security.js";

export default function handler(req: Req, res: Res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  const token = randomBytes(32).toString("hex");
  res.setHeader("Set-Cookie", `csrf=${token}; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=3600`);
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ token });
}
