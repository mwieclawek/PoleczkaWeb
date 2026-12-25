import { timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getPublicCatalog } from "@/lib/catalog";

export const dynamic = "force-dynamic";

function buildCorsHeaders(): Record<string, string> {
  return {
    "Access-Control-Allow-Origin":
      process.env.CATALOG_CORS_ORIGIN?.trim() || "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-catalog-secret",
  };
}

function shouldBypassCache(request: NextRequest): boolean {
  if (request.nextUrl.searchParams.get("fresh") === "1") {
    return true;
  }

  const expectedSecret = process.env.CATALOG_SYNC_SECRET?.trim();
  const providedSecret = request.headers.get("x-catalog-secret")?.trim();

  if (!expectedSecret || !providedSecret) {
    return false;
  }

  const expectedBuf = Buffer.from(expectedSecret, "utf8");
  const providedBuf = Buffer.from(providedSecret, "utf8");

  if (expectedBuf.length !== providedBuf.length) {
    return false;
  }

  return timingSafeEqual(expectedBuf, providedBuf);
}

export async function GET(request: NextRequest) {
  const bypassCache = shouldBypassCache(request);
  const payload = await getPublicCatalog({ bypassCache });

  const cacheControl = bypassCache
    ? "no-store, no-cache, must-revalidate"
    : "public, s-maxage=300, stale-while-revalidate=600";

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      ...buildCorsHeaders(),
      "Cache-Control": cacheControl,
    },
  });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: buildCorsHeaders(),
  });
}
