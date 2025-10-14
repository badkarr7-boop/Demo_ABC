const OPEN_CORPORATES_API_BASE = "https://api.opencorporates.com/v0.4";

type Primitive = string | number | boolean | undefined | null;

function buildUrl(
  path: string,
  params?: Record<string, Primitive> | URLSearchParams
): URL {
  const url = new URL(path, OPEN_CORPORATES_API_BASE);
  if (params instanceof URLSearchParams) {
    // Copy provided params
    params.forEach((value, key) => url.searchParams.set(key, value));
  } else if (params && typeof params === "object") {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null) continue;
      url.searchParams.set(key, String(value));
    }
  }
  const apiToken = process.env.OPEN_CORPORATES_API_TOKEN;
  if (apiToken) url.searchParams.set("api_token", apiToken);
  return url;
}

export interface SearchCompaniesParams {
  q: string;
  jurisdiction_code?: string;
  country_code?: string;
  current_status?: string; // e.g. active, dissolved
  page?: number;
  per_page?: number;
  order?: string;
}

export interface OpenCorporatesCompanySummary {
  name?: string;
  company_number?: string;
  jurisdiction_code?: string;
  company_type?: string;
  current_status?: string;
  incorporation_date?: string;
  dissolution_date?: string | null;
  registered_address?: unknown;
}

export interface OpenCorporatesSearchResults {
  api_version?: string;
  results?: {
    companies?: Array<{ company: OpenCorporatesCompanySummary }>;
    page?: number;
    per_page?: number;
    total_pages?: number;
    total_count?: number;
  };
  error?: unknown;
}

export interface OpenCorporatesCompanyDetail {
  api_version?: string;
  results?: {
    company?: OpenCorporatesCompanySummary & Record<string, unknown>;
  };
  error?: unknown;
}

export async function searchCompanies(
  params: SearchCompaniesParams
): Promise<OpenCorporatesSearchResults> {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    sp.set(key, String(value));
  }
  const url = buildUrl("/companies/search", sp);
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) {
    throw new Error(`OpenCorporates search failed: ${res.status}`);
  }
  return (await res.json()) as OpenCorporatesSearchResults;
}

export async function getCompany(
  jurisdictionCode: string,
  companyNumber: string
): Promise<OpenCorporatesCompanyDetail> {
  const url = buildUrl(`/companies/${jurisdictionCode}/${companyNumber}`);
  const res = await fetch(url, { next: { revalidate: 300 } });
  if (!res.ok) {
    throw new Error(
      `OpenCorporates company fetch failed: ${res.status} ${jurisdictionCode}/${companyNumber}`
    );
  }
  return (await res.json()) as OpenCorporatesCompanyDetail;
}
