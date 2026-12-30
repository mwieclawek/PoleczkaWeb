import { timingSafeEqual } from "crypto";
export {
  createUnauthorizedAdminResponse,
  isAuthorizedAdminRequest,
} from "@/lib/admin-basic-auth";

export function isAuthorizedOpsHubCallback(request: Request): boolean {
  const secrets = Array.from(
    new Set(
      [
        process.env.OPSHUB_WEBHOOK_API_KEY?.trim(),
        process.env.OPSHUB_CALLBACK_API_KEY?.trim(),
      ].filter((value): value is string => Boolean(value))
    )
  );

  if (secrets.length === 0) return false;

  let providedToken = request.headers.get("x-api-key")?.trim() || "";
  if (!providedToken) {
    const authHeader = request.headers.get("authorization")?.trim() || "";
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    providedToken = match ? match[1].trim() : "";
  }

  if (!providedToken) return false;

  const providedBuf = Buffer.from(providedToken, "utf8");

  return secrets.some((secret) => {
    const expectedBuf = Buffer.from(secret, "utf8");
    if (providedBuf.length !== expectedBuf.length) return false;
    return timingSafeEqual(providedBuf, expectedBuf);
  });
}
