import { NextResponse, NextRequest } from "next/server";
import { getCompany } from "@/lib/opencorporates";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string[] }> }
) {
  const { id: segments } = await params;
  if (!Array.isArray(segments) || segments.length !== 2) {
    return NextResponse.json(
      { error: "Path must be /api/opencorporates/company/{jurisdiction_code}/{company_number}" },
      { status: 400 }
    );
  }
  const [jurisdictionCode, companyNumber] = segments;
  try {
    const data = await getCompany(jurisdictionCode, companyNumber);
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 502 }
    );
  }
}
