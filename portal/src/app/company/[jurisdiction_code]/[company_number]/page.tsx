import Link from "next/link";
import { getCompany, type OpenCorporatesCompanySummary } from "@/lib/opencorporates";

interface Params {
  jurisdiction_code: string;
  company_number: string;
}

export default async function CompanyPage({ params }: { params: Params }) {
  const { jurisdiction_code, company_number } = params;
  const data = await getCompany(jurisdiction_code, company_number);
  const company: OpenCorporatesCompanySummary | undefined = data.results?.company;

  const status = company?.current_status;
  const statusColor = (status ?? '').toLowerCase() === 'active' ? '#16a34a' : '#a3a3a3';

  return (
    <div className="font-sans min-h-screen p-8 pb-20 sm:p-20">
      <main className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-black/60 dark:text-white/60 hover:underline">← Back to search</Link>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">{company?.name ?? 'Company'}</h1>
        <div className="mt-2 text-sm text-black/60 dark:text-white/60">
          {company?.jurisdiction_code?.toUpperCase() ?? jurisdiction_code.toUpperCase()} · {company?.company_number ?? company_number}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded border border-black/10 dark:border-white/10 p-4">
            <div className="text-xs uppercase tracking-wide text-black/60 dark:text-white/60">Legal status</div>
            <div className="mt-2 inline-flex items-center gap-2 text-sm">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: statusColor }} />
              {status ?? 'Unknown'}
            </div>
          </div>
          <div className="rounded border border-black/10 dark:border-white/10 p-4">
            <div className="text-xs uppercase tracking-wide text-black/60 dark:text-white/60">Company type</div>
            <div className="mt-2 text-sm">{company?.company_type ?? '—'}</div>
          </div>
          <div className="rounded border border-black/10 dark:border-white/10 p-4">
            <div className="text-xs uppercase tracking-wide text-black/60 dark:text-white/60">Incorporation date</div>
            <div className="mt-2 text-sm">{company?.incorporation_date ?? '—'}</div>
          </div>
          <div className="rounded border border-black/10 dark:border-white/10 p-4">
            <div className="text-xs uppercase tracking-wide text-black/60 dark:text-white/60">Dissolution date</div>
            <div className="mt-2 text-sm">{company?.dissolution_date ?? '—'}</div>
          </div>
        </div>

        <div className="mt-6 rounded border border-black/10 dark:border-white/10 p-4">
          <div className="text-xs uppercase tracking-wide text-black/60 dark:text-white/60">Raw data</div>
          <pre className="mt-2 text-xs overflow-auto max-h-[400px]">{JSON.stringify(company ?? {}, null, 2)}</pre>
        </div>
      </main>
    </div>
  );
}
