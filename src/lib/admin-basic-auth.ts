import { NextResponse } from "next/server";

export function isAuthorizedAdminRequest(request: Request): boolean {
  const authHeader = request.headers.get("authorization");
  if (!authHeader) return false;

  const [scheme, authValue] = authHeader.split(" ");
  if (scheme?.toLowerCase() !== "basic" || !authValue) return false;

  try {
    const decoded = atob(authValue);
    const separatorIdx = decoded.indexOf(":");
    if (separatorIdx < 0) return false;

    const user = decoded.slice(0, separatorIdx);
    const pwd = decoded.slice(separatorIdx + 1);
    const expectedPassword = process.env.ADMIN_PASSWORD || "BistroMPM26!";
    return user === "admin" && pwd === expectedPassword;
  } catch {
    return false;
  }
}

export function createUnauthorizedAdminResponse(): NextResponse {
  return new NextResponse("Authentication Required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Secure Area"',
    },
  });
}
