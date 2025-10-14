'use client';

import { useCallback, useEffect, useState, useTransition } from 'react';
import Link from 'next/link';

type Company = {
  name?: string;
  company_number?: string;
  jurisdiction_code?: string;
  company_type?: string;
  current_status?: string;
  incorporation_date?: string;
};

type SearchResponse = {
  results?: {
    companies?: Array<{ company: Company }>;
    page?: number;
    per_page?: number;
    total_pages?: number;
    total_count?: number;
  };
  error?: unknown;
};

const STATUS_OPTIONS = [
  { value: '', label: 'Any status' },
  { value: 'active', label: 'Active' },
  { value: 'dissolved', label: 'Dissolved' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'liquidation', label: 'In liquidation' },
];

export default function SearchForm() {
  const [q, setQ] = useState('');
  const [jurisdiction, setJurisdiction] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [perPage] = useState(20);
  const [data, setData] = useState<SearchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const totalPages = data?.results?.total_pages ?? 0;
  const companies = data?.results?.companies ?? [];

  const canPrev = page > 1;
  const canNext = totalPages === 0 ? false : page < totalPages;

  function isAbortError(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'name' in (error as { [k: string]: unknown }) &&
      (error as { name?: string }).name === 'AbortError'
    );
  }

  const runSearch = useCallback((signal?: AbortSignal) => {
    const params = new URLSearchParams();
    params.set('q', q);
    if (jurisdiction) params.set('jurisdiction_code', jurisdiction);
    if (status) params.set('current_status', status);
    params.set('page', String(page));
    params.set('per_page', String(perPage));

    setError(null);

    return fetch(`/api/opencorporates/search?${params.toString()}`, { signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(await res.text());
        return (await res.json()) as SearchResponse;
      })
      .then(setData)
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        const message = err instanceof Error ? err.message : 'Search failed';
        setError(message);
        setData(null);
      });
  }, [q, jurisdiction, status, page, perPage]);

  useEffect(() => {
    if (!q) {
      setData(null);
      return;
    }
    const controller = new AbortController();
    startTransition(() => {
      runSearch(controller.signal);
    });
    return () => controller.abort();
  }, [q, jurisdiction, status, page, perPage, runSearch, startTransition]);

  const onSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!q) return;
    setPage(1);
    const controller = new AbortController();
    startTransition(() => {
      runSearch(controller.signal);
    });
  }, [q, runSearch, startTransition]);

  return (
    <div className="w-full max-w-5xl">
      <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-6 gap-3 md:gap-4">
        <input
          type="text"
          placeholder="Search companies (e.g., Acme)"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="md:col-span-3 col-span-1 h-11 rounded border border-black/10 dark:border-white/10 bg-transparent px-3"
          aria-label="Company name search"
        />
        <input
          type="text"
          placeholder="Jurisdiction code (e.g., gb, us_ca)"
          value={jurisdiction}
          onChange={(e) => setJurisdiction(e.target.value.trim())}
          className="md:col-span-1 col-span-1 h-11 rounded border border-black/10 dark:border-white/10 bg-transparent px-3"
          aria-label="Jurisdiction code"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="md:col-span-1 col-span-1 h-11 rounded border border-black/10 dark:border-white/10 bg-transparent px-3"
          aria-label="Legal status filter"
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <button
          type="submit"
          className="md:col-span-1 col-span-1 h-11 rounded bg-foreground text-background font-medium"
          disabled={!q || isPending}
        >
          {isPending ? 'Searching…' : 'Search'}
        </button>
      </form>

      {error && (
        <div className="mt-4 text-red-600 text-sm">{error}</div>
      )}

      {companies.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-black/60 dark:text-white/60">
              Page {data?.results?.page ?? page} of {totalPages || 1}
            </div>
            <div className="flex gap-2">
              <button
                className="px-3 h-9 rounded border border-black/10 dark:border-white/10 disabled:opacity-50"
                disabled={!canPrev}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </button>
              <button
                className="px-3 h-9 rounded border border-black/10 dark:border-white/10 disabled:opacity-50"
                disabled={!canNext}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          </div>

          <ul className="divide-y divide-black/10 dark:divide-white/10 rounded border border-black/10 dark:border-white/10 overflow-hidden">
            {companies.map((item, idx) => {
              const c = item.company || {};
              const idHref = c.jurisdiction_code && c.company_number
                ? `/company/${c.jurisdiction_code}/${c.company_number}`
                : undefined;
              return (
                <li key={`${c.jurisdiction_code}-${c.company_number}-${idx}`} className="p-4 grid grid-cols-1 md:grid-cols-6 gap-2 md:gap-4 items-center">
                  <div className="md:col-span-3">
                    <div className="font-medium text-base">
                      {idHref ? (
                        <Link className="hover:underline" href={idHref}>{c.name ?? '—'}</Link>
                      ) : (
                        c.name ?? '—'
                      )}
                    </div>
                    <div className="text-xs text-black/60 dark:text-white/60">
                      {c.jurisdiction_code?.toUpperCase() || '—'} · {c.company_number || '—'}
                    </div>
                  </div>
                  <div className="md:col-span-1 text-sm">
                    {c.current_status ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: (c.current_status ?? '').toLowerCase() === 'active' ? '#16a34a' : '#a3a3a3' }}
                        />
                        {c.current_status}
                      </span>
                    ) : '—'}
                  </div>
                  <div className="md:col-span-1 text-sm">{c.company_type ?? '—'}</div>
                  <div className="md:col-span-1 text-sm">{c.incorporation_date ?? '—'}</div>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center justify-between mt-3">
            <div className="text-sm text-black/60 dark:text-white/60">
              Total results: {data?.results?.total_count ?? companies.length}
            </div>
            <div className="flex gap-2">
              <button
                className="px-3 h-9 rounded border border-black/10 dark:border-white/10 disabled:opacity-50"
                disabled={!canPrev}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </button>
              <button
                className="px-3 h-9 rounded border border-black/10 dark:border-white/10 disabled:opacity-50"
                disabled={!canNext}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {isPending && !companies.length && q && (
        <div className="mt-6 text-sm text-black/60 dark:text-white/60">Loading…</div>
      )}
    </div>
  );
}
