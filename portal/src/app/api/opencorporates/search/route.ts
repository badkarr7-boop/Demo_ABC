import { NextResponse } from "next/server";
import { searchCompanies } from "@/lib/opencorporates";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const q = searchParams.get("q");
  if (!q || q.trim().length === 0) {
    return NextResponse.json(
      { error: "Missing required query param 'q'" },
      { status: 400 }
    );
  }

  const allowed = new Set([
    "q",
    "jurisdiction_code",
    "country_code",
    "current_status",
    "page",
    "per_page",
    "order",
  ]);

  const params: Record<string, string> = {};
  for (const [key, value] of searchParams.entries()) {
    if (allowed.has(key) && value !== "") {
      params[key] = value;
    }
  }

  try {
    const data = await searchCompanies({
      q: params.q,
      jurisdiction_code: params.jurisdiction_code,
      country_code: params.country_code,
      current_status: params.current_status,
      page: params.page ? Number(params.page) : undefined,
      per_page: params.per_page ? Number(params.per_page) : undefined,
      order: params.order,
    });
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 502 }
    );
  }
}
