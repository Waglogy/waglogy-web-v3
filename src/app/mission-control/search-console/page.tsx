"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import MissionControlShell from "../_components/MissionControlShell";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";

// Search Console properties the importer accepts. Kept in sync with the backend
// allow-list in src/utils/searchConsole.js (`properties`).
const PROPERTIES = [
  { value: "sc-domain:waglogy.com", label: "Domain property — sc-domain:waglogy.com" },
  { value: "https://waglogy.com/", label: "URL-prefix property — https://waglogy.com/" },
];

interface Filter {
  name: string;
  value: string;
}

interface Metric {
  key: string;
  clicks: number;
  impressions: number;
  ctr: number; // fraction, e.g. 0.038 == 3.8%
  position: number;
}

interface Totals {
  clicks: number;
  impressions: number;
  ctr: number;
  position: number | null;
}

interface ReportSummary {
  _id: string;
  property: string;
  sourceFile?: string;
  startDate?: string;
  endDate?: string;
  filters?: Filter[];
  totals?: Totals;
  createdAt?: string;
  fingerprint?: string;
  isBaseline?: boolean;
}

interface ReportDetail extends ReportSummary {
  daily?: Metric[];
  queries?: Metric[];
  pages?: Metric[];
  countries?: Metric[];
  devices?: Metric[];
}

// The importer allows up to 5,000 rows per file. Rendering every row would be
// heavy and unreadable, so tables show the strongest rows by impressions and
// state exactly how many were hidden — never a silent cap.
const TABLE_ROW_LIMIT = 100;

const int = (n: number | undefined | null) =>
  typeof n === "number" ? n.toLocaleString("en-IN") : "—";
const pct = (ctr: number | undefined | null) =>
  typeof ctr === "number" ? `${(ctr * 100).toFixed(2)}%` : "—";
const pos = (p: number | undefined | null) =>
  typeof p === "number" ? p.toFixed(1) : "—";
const fmtDate = (d?: string) =>
  d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";

export default function SearchConsoleDashboard() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  const [reports, setReports] = useState<ReportSummary[]>([]);
  const [selected, setSelected] = useState<ReportDetail | null>(null);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [property, setProperty] = useState(PROPERTIES[0].value);
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const authHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const fetchReports = useCallback(async () => {
    if (!token) return;
    try {
      const res = await apiClient<{ data: ReportSummary[] }>("/api/v1/search-console", {
        headers: authHeader(),
      });
      setReports(res.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load saved reports." });
    } finally {
      setLoadingList(false);
    }
  }, [token, authHeader]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) fetchReports();
  }, [token, fetchReports]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  async function openReport(row: ReportSummary) {
    if (!token) return;
    setLoadingDetail(true);
    setSelected(row); // show summary immediately while the full report loads
    try {
      // The seeded baseline is not a real DB document; it has its own endpoint.
      const path = row.isBaseline ? "/api/v1/search-console/baseline" : `/api/v1/search-console/${row._id}`;
      const res = await apiClient<{ data: ReportDetail }>(path, { headers: authHeader() });
      setSelected(res.data);
    } catch {
      setMessage({ type: "error", text: "Failed to open report." });
      setSelected(null);
    } finally {
      setLoadingDetail(false);
    }
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !file || uploading) return;
    setUploading(true);
    setMessage(null);
    try {
      const form = new FormData();
      form.append("property", property);
      form.append("file", file);
      // Use fetch directly: FormData needs the browser-set multipart boundary,
      // and we want the importer's descriptive validation message on failure.
      const res = await fetch(`${API_BASE_URL}/api/v1/search-console`, {
        method: "POST",
        headers: authHeader(),
        body: form,
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessage({ type: "error", text: body.message || "Import failed. Check the file and try again." });
        return;
      }
      if (body.duplicate) {
        setMessage({ type: "success", text: "This export was already imported — showing the existing report." });
      } else {
        setMessage({ type: "success", text: "Report imported." });
      }
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      await fetchReports();
      if (body.data) openReport({ ...body.data, isBaseline: body.duplicate && body.data._id === "baseline" });
    } catch {
      setMessage({ type: "error", text: "Network error during import." });
    } finally {
      setUploading(false);
    }
  }

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-600">
        <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <MissionControlShell>
      {message && (
        <div
          className={`mb-6 p-4 rounded-xl font-medium text-sm ${
            message.type === "success"
              ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800"
              : "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Search Console</h2>
        <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">
          Imported snapshots of Google Search Console performance exports.
        </p>
        <p className="mt-2 text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2 inline-block">
          These are uploaded snapshots, not live Google data. Totals come from the daily chart; the
          average position is impression-weighted and approximate because Google rounds exported values.
        </p>
      </div>

      {selected ? (
        <ReportView
          report={selected}
          loading={loadingDetail}
          onBack={() => setSelected(null)}
        />
      ) : (
        <>
          {/* Upload panel */}
          <form
            onSubmit={handleUpload}
            className="mb-8 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5 sm:p-6"
          >
            <h3 className="text-[15px] font-black text-neutral-600 dark:text-white mb-1">Import an export</h3>
            <p className="text-[13px] text-neutral-400 dark:text-neutral-200 mb-4">
              In Search Console, open Performance → Export → CSV (a ZIP). Select the matching property
              below, then upload the ZIP (max 2 MB). Duplicate exports are detected automatically.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="flex-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5">
                  Property
                </label>
                <select
                  value={property}
                  onChange={(e) => setProperty(e.target.value)}
                  className="w-full text-[13px] font-semibold rounded-lg border border-neutral-100 dark:border-neutral-500 bg-neutral-50 dark:bg-neutral-600 text-neutral-600 dark:text-white px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-200 cursor-pointer"
                >
                  {PROPERTIES.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5">
                  Export ZIP
                </label>
                <input
                  ref={fileRef}
                  id="sc-file"
                  type="file"
                  accept=".zip,application/zip"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className="w-full text-[13px] text-neutral-500 dark:text-neutral-200 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-[13px] file:font-bold file:bg-primary-50 file:text-primary-200 dark:file:bg-primary-600/30 dark:file:text-primary-100 hover:file:bg-primary-100 cursor-pointer"
                />
              </div>
              <button
                type="submit"
                disabled={!file || uploading}
                className="shrink-0 px-5 py-2.5 rounded-xl text-sm font-bold bg-primary-200 text-white hover:bg-primary-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {uploading ? "Importing…" : "Import"}
              </button>
            </div>
          </form>

          {/* Reports list */}
          {loadingList ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : reports.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
              <p className="text-neutral-300 dark:text-neutral-200 font-medium">
                No reports yet. Import a Search Console export to get started.
              </p>
            </div>
          ) : (
            <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 border-b border-neutral-100 dark:border-neutral-500">
                    <tr>
                      <th className="px-5 py-3">Date range</th>
                      <th className="px-5 py-3">Property</th>
                      <th className="px-5 py-3 text-right">Clicks</th>
                      <th className="px-5 py-3 text-right">Impressions</th>
                      <th className="px-5 py-3 text-right">CTR</th>
                      <th className="px-5 py-3 text-right">Avg. pos.</th>
                      <th className="px-5 py-3">Imported</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 dark:divide-neutral-500">
                    {reports.map((r) => (
                      <tr
                        key={r._id}
                        onClick={() => openReport(r)}
                        className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-600/50 transition-colors"
                      >
                        <td className="px-5 py-3.5 font-semibold text-neutral-600 dark:text-white whitespace-nowrap">
                          {fmtDate(r.startDate)} – {fmtDate(r.endDate)}
                          {r.isBaseline && (
                            <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-neutral-100 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200">
                              Seeded baseline
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-neutral-400 dark:text-neutral-200 whitespace-nowrap">{r.property}</td>
                        <td className="px-5 py-3.5 text-right text-neutral-600 dark:text-white">{int(r.totals?.clicks)}</td>
                        <td className="px-5 py-3.5 text-right text-neutral-600 dark:text-white">{int(r.totals?.impressions)}</td>
                        <td className="px-5 py-3.5 text-right text-neutral-400 dark:text-neutral-200">{pct(r.totals?.ctr)}</td>
                        <td className="px-5 py-3.5 text-right text-neutral-400 dark:text-neutral-200">{pos(r.totals?.position)}</td>
                        <td className="px-5 py-3.5 text-neutral-300 dark:text-neutral-200 whitespace-nowrap">{fmtDate(r.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </MissionControlShell>
  );
}

function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5">
      <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">{label}</p>
      <p className="mt-1.5 text-2xl font-black text-neutral-600 dark:text-white">{value}</p>
      {hint && <p className="mt-1 text-[11px] text-neutral-300 dark:text-neutral-200">{hint}</p>}
    </div>
  );
}

function MetricTable({
  title,
  keyHeader,
  rows,
  sortByKey = false,
}: {
  title: string;
  keyHeader: string;
  rows?: Metric[];
  sortByKey?: boolean;
}) {
  if (!rows) return null;
  const sorted = [...rows].sort((a, b) =>
    sortByKey ? a.key.localeCompare(b.key) : b.impressions - a.impressions
  );
  const shown = sorted.slice(0, TABLE_ROW_LIMIT);
  const hidden = sorted.length - shown.length;
  return (
    <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-neutral-100 dark:border-neutral-500 flex items-center justify-between">
        <h4 className="text-[14px] font-black text-neutral-600 dark:text-white">{title}</h4>
        <span className="text-[11px] text-neutral-300 dark:text-neutral-200">
          {hidden > 0
            ? sortByKey
              ? `First ${shown.length} of ${sorted.length} by date`
              : `Top ${shown.length} of ${sorted.length} by impressions`
            : `${sorted.length} rows`}
        </span>
      </div>
      {sorted.length === 0 ? (
        <p className="px-5 py-8 text-center text-[13px] text-neutral-300 dark:text-neutral-200">No rows in this export.</p>
      ) : (
        <div className="overflow-x-auto max-h-[28rem]">
          <table className="w-full text-left text-[13px]">
            <thead className="sticky top-0 bg-white dark:bg-neutral-500 text-[11px] font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 border-b border-neutral-100 dark:border-neutral-500">
              <tr>
                <th className="px-5 py-2.5">{keyHeader}</th>
                <th className="px-5 py-2.5 text-right">Clicks</th>
                <th className="px-5 py-2.5 text-right">Impr.</th>
                <th className="px-5 py-2.5 text-right">CTR</th>
                <th className="px-5 py-2.5 text-right">Pos.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-500">
              {shown.map((row) => (
                <tr key={row.key}>
                  <td className="px-5 py-2.5 text-neutral-600 dark:text-white break-all max-w-md">{row.key}</td>
                  <td className="px-5 py-2.5 text-right text-neutral-600 dark:text-white">{int(row.clicks)}</td>
                  <td className="px-5 py-2.5 text-right text-neutral-400 dark:text-neutral-200">{int(row.impressions)}</td>
                  <td className="px-5 py-2.5 text-right text-neutral-400 dark:text-neutral-200">{pct(row.ctr)}</td>
                  <td className="px-5 py-2.5 text-right text-neutral-400 dark:text-neutral-200">{pos(row.position)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ReportView({
  report,
  loading,
  onBack,
}: {
  report: ReportDetail;
  loading: boolean;
  onBack: () => void;
}) {
  return (
    <div>
      <button
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-primary-200 hover:text-primary-300 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to reports
      </button>

      <div className="mb-5">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl font-black text-neutral-600 dark:text-white">
            {fmtDate(report.startDate)} – {fmtDate(report.endDate)}
          </h3>
          {report.isBaseline && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-neutral-100 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200">
              Seeded baseline
            </span>
          )}
        </div>
        <p className="mt-1 text-[13px] text-neutral-400 dark:text-neutral-200">
          {report.property}
          {report.sourceFile ? ` · ${report.sourceFile}` : ""}
        </p>
        {report.filters && report.filters.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {report.filters.map((f, i) => (
              <span
                key={`${f.name}-${i}`}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-neutral-100 dark:bg-neutral-600 text-neutral-500 dark:text-neutral-200"
              >
                {f.name}: {f.value}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Totals */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Clicks" value={int(report.totals?.clicks)} hint="From daily chart" />
        <StatCard label="Impressions" value={int(report.totals?.impressions)} hint="From daily chart" />
        <StatCard label="CTR" value={pct(report.totals?.ctr)} hint="Clicks ÷ impressions" />
        <StatCard label="Avg. position" value={pos(report.totals?.position)} hint="Impression-weighted, approximate" />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-6">
          <MetricTable title="Top queries" keyHeader="Query" rows={report.queries} />
          <MetricTable title="Top pages" keyHeader="Page" rows={report.pages} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MetricTable title="Countries" keyHeader="Country" rows={report.countries} />
            <MetricTable title="Devices" keyHeader="Device" rows={report.devices} />
          </div>
          <MetricTable title="Daily" keyHeader="Date" rows={report.daily} sortByKey />
        </div>
      )}
    </div>
  );
}
