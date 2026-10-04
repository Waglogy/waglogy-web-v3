"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import {
  Client,
  DomainRecord,
  HostingRecord,
  SERVICE_PRESETS,
  CLIENT_STATUSES,
  toDateInput,
} from "./_lib";

const input = "w-full px-3 py-2.5 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-neutral-50 dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200";
const labelCls = "block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5";

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className={labelCls}>{label}</span>
      {children}
    </label>
  );
}

function Card({ title, subtitle, children, action }: { title: string; subtitle?: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mc-panel bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="text-sm font-black text-neutral-600 dark:text-white">{title}</h3>
          {subtitle && <p className="text-xs text-neutral-300 dark:text-neutral-200 mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export default function ClientForm({ initial }: { initial?: Client | null }) {
  const { token } = useAuth();
  const router = useRouter();
  const isEdit = !!initial?._id;

  const [name, setName] = useState(initial?.name ?? "");
  const [contactPerson, setContactPerson] = useState(initial?.contactPerson ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [address, setAddress] = useState(initial?.address ?? "");

  const [services, setServices] = useState<string[]>(initial?.services ?? []);
  const [customService, setCustomService] = useState("");

  const [projectName, setProjectName] = useState(initial?.projectName ?? "");
  const [projectDetails, setProjectDetails] = useState(initial?.projectDetails ?? "");

  const [domains, setDomains] = useState<DomainRecord[]>(initial?.domains?.length ? initial.domains : []);
  const [hosting, setHosting] = useState<HostingRecord[]>(initial?.hosting?.length ? initial.hosting : []);

  const [revenue, setRevenue] = useState(initial?.revenue != null ? String(initial.revenue) : "");
  const [startDate, setStartDate] = useState(toDateInput(initial?.startDate));
  const [endDate, setEndDate] = useState(toDateInput(initial?.endDate));
  const [status, setStatus] = useState(initial?.status ?? "active");
  const [notes, setNotes] = useState(initial?.notes ?? "");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggleService(s: string) {
    setServices((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  }
  function addCustomService() {
    const v = customService.trim();
    if (v && !services.includes(v)) setServices((prev) => [...prev, v]);
    setCustomService("");
  }

  function updateDomain(i: number, patch: Partial<DomainRecord>) {
    setDomains((prev) => prev.map((d, idx) => (idx === i ? { ...d, ...patch } : d)));
  }
  function updateHosting(i: number, patch: Partial<HostingRecord>) {
    setHosting((prev) => prev.map((h, idx) => (idx === i ? { ...h, ...patch } : h)));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setError(null);

    const clean = (v: string) => (v.trim() ? v.trim() : undefined);
    const payload = {
      name: name.trim(),
      contactPerson: clean(contactPerson),
      email: clean(email),
      phone: clean(phone),
      address: clean(address),
      services,
      projectName: clean(projectName),
      projectDetails: clean(projectDetails),
      // Drop rows with no identifying value.
      domains: domains
        .filter((d) => (d.name || "").trim())
        .map((d) => ({ ...d, name: d.name?.trim() })),
      hosting: hosting
        .filter((h) => (h.provider || "").trim() || (h.plan || "").trim())
        .map((h) => ({ ...h, provider: h.provider?.trim() })),
      revenue: revenue ? parseFloat(revenue) : 0,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      status,
      notes: clean(notes),
    };

    try {
      if (isEdit) {
        await apiClient(`/api/v1/clients/${initial!._id}`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
      } else {
        await apiClient("/api/v1/clients", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
      }
      router.push("/mission-control/clients");
      router.refresh();
    } catch {
      setError("Failed to save client. Check the required fields and try again.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6 max-w-4xl">
      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800 text-sm font-medium">
          {error}
        </div>
      )}

      {/* Identity */}
      <Card title="Client Details">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Client / Company Name *">
            <input required value={name} onChange={(e) => setName(e.target.value)} className={input} placeholder="Acme Pvt. Ltd." />
          </Field>
          <Field label="Contact Person">
            <input value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} className={input} placeholder="Jane Doe" />
          </Field>
          <Field label="Email">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} placeholder="jane@acme.com" />
          </Field>
          <Field label="Phone">
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className={input} placeholder="+91 …" />
          </Field>
          <Field label="Address" className="sm:col-span-2">
            <input value={address} onChange={(e) => setAddress(e.target.value)} className={input} placeholder="City, Country" />
          </Field>
        </div>
      </Card>

      {/* Services */}
      <Card title="Services" subtitle="Pick from our offerings or add custom ones.">
        <div className="flex flex-wrap gap-2 mb-3">
          {SERVICE_PRESETS.map((s) => {
            const on = services.includes(s);
            return (
              <button key={s} type="button" onClick={() => toggleService(s)} className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                on
                  ? "bg-primary-200 text-white border-primary-200"
                  : "bg-neutral-50 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200 border-neutral-100 dark:border-neutral-500 hover:border-primary-200"
              }`}>
                {on ? "✓ " : ""}{s}
              </button>
            );
          })}
        </div>

        {/* Custom services chosen that aren't presets */}
        {services.filter((s) => !SERVICE_PRESETS.includes(s)).length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {services.filter((s) => !SERVICE_PRESETS.includes(s)).map((s) => (
              <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-accent-50 dark:bg-accent-600/20 text-accent-200 border border-accent-100 dark:border-accent-600/40">
                {s}
                <button type="button" onClick={() => toggleService(s)} className="hover:text-red-500">×</button>
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          <input
            value={customService}
            onChange={(e) => setCustomService(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustomService(); } }}
            className={input}
            placeholder="Add a custom service…"
          />
          <button type="button" onClick={addCustomService} className="shrink-0 px-4 py-2.5 rounded-xl bg-white dark:bg-neutral-600 border border-neutral-100 dark:border-neutral-500 text-neutral-500 dark:text-neutral-200 text-sm font-bold hover:border-primary-200 transition-colors">
            Add
          </button>
        </div>
      </Card>

      {/* Project */}
      <Card title="Project">
        <div className="space-y-4">
          <Field label="Project Name">
            <input value={projectName} onChange={(e) => setProjectName(e.target.value)} className={input} placeholder="Website revamp" />
          </Field>
          <Field label="Project Details">
            <textarea value={projectDetails} onChange={(e) => setProjectDetails(e.target.value)} rows={4} className={input} placeholder="Scope, deliverables, notes…" />
          </Field>
        </div>
      </Card>

      {/* Domains */}
      <Card
        title="Domains"
        subtitle="Track registrations and expiry for renewal reminders."
        action={
          <button type="button" onClick={() => setDomains((p) => [...p, { autoRenew: false }])} className="shrink-0 px-3 py-1.5 rounded-lg bg-primary-50 dark:bg-primary-600/30 text-primary-200 dark:text-primary-100 text-xs font-bold hover:bg-primary-100 transition-colors">
            + Add domain
          </button>
        }
      >
        {domains.length === 0 ? (
          <p className="text-sm text-neutral-300 dark:text-neutral-200">No domains added.</p>
        ) : (
          <div className="space-y-4">
            {domains.map((d, i) => (
              <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-600 border border-neutral-100 dark:border-neutral-500 relative">
                <Field label="Domain">
                  <input value={d.name ?? ""} onChange={(e) => updateDomain(i, { name: e.target.value })} className={input} placeholder="example.com" />
                </Field>
                <Field label="Registrar">
                  <input value={d.registrar ?? ""} onChange={(e) => updateDomain(i, { registrar: e.target.value })} className={input} placeholder="GoDaddy, Namecheap…" />
                </Field>
                <Field label="Registered On">
                  <input type="date" value={toDateInput(d.registeredOn)} onChange={(e) => updateDomain(i, { registeredOn: e.target.value })} className={input} />
                </Field>
                <Field label="Expires On">
                  <input type="date" value={toDateInput(d.expiresOn)} onChange={(e) => updateDomain(i, { expiresOn: e.target.value })} className={input} />
                </Field>
                <div className="flex items-center justify-between sm:col-span-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={!!d.autoRenew} onChange={(e) => updateDomain(i, { autoRenew: e.target.checked })} className="w-4 h-4 rounded accent-primary-200" />
                    <span className="text-sm font-medium text-neutral-500 dark:text-neutral-200">Auto-renew</span>
                  </label>
                  <button type="button" onClick={() => setDomains((p) => p.filter((_, idx) => idx !== i))} className="text-xs font-bold text-red-500 hover:text-red-600">Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Hosting */}
      <Card
        title="Hosting"
        subtitle="Infrastructure subscriptions and their expiry."
        action={
          <button type="button" onClick={() => setHosting((p) => [...p, { autoRenew: false }])} className="shrink-0 px-3 py-1.5 rounded-lg bg-primary-50 dark:bg-primary-600/30 text-primary-200 dark:text-primary-100 text-xs font-bold hover:bg-primary-100 transition-colors">
            + Add hosting
          </button>
        }
      >
        {hosting.length === 0 ? (
          <p className="text-sm text-neutral-300 dark:text-neutral-200">No hosting added.</p>
        ) : (
          <div className="space-y-4">
            {hosting.map((h, i) => (
              <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-600 border border-neutral-100 dark:border-neutral-500">
                <Field label="Provider">
                  <input value={h.provider ?? ""} onChange={(e) => updateHosting(i, { provider: e.target.value })} className={input} placeholder="AWS, Hostinger, Vercel…" />
                </Field>
                <Field label="Plan">
                  <input value={h.plan ?? ""} onChange={(e) => updateHosting(i, { plan: e.target.value })} className={input} placeholder="Business, Pro…" />
                </Field>
                <Field label="Started On">
                  <input type="date" value={toDateInput(h.startedOn)} onChange={(e) => updateHosting(i, { startedOn: e.target.value })} className={input} />
                </Field>
                <Field label="Expires On">
                  <input type="date" value={toDateInput(h.expiresOn)} onChange={(e) => updateHosting(i, { expiresOn: e.target.value })} className={input} />
                </Field>
                <div className="flex items-center justify-between sm:col-span-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={!!h.autoRenew} onChange={(e) => updateHosting(i, { autoRenew: e.target.checked })} className="w-4 h-4 rounded accent-primary-200" />
                    <span className="text-sm font-medium text-neutral-500 dark:text-neutral-200">Auto-renew</span>
                  </label>
                  <button type="button" onClick={() => setHosting((p) => p.filter((_, idx) => idx !== i))} className="text-xs font-bold text-red-500 hover:text-red-600">Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Commercials */}
      <Card title="Commercials & Status">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Revenue (₹)">
            <input type="number" min="0" step="1" value={revenue} onChange={(e) => setRevenue(e.target.value)} className={input} placeholder="0" />
          </Field>
          <Field label="Status">
            <select value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className={`${input} capitalize`}>
              {CLIENT_STATUSES.map((s) => <option key={s} value={s}>{s.replace("-", " ")}</option>)}
            </select>
          </Field>
          <Field label="Start Date">
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={input} />
          </Field>
          <Field label="End Date">
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={input} />
          </Field>
          <Field label="Notes" className="sm:col-span-2">
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className={input} placeholder="Internal notes…" />
          </Field>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 sticky bottom-0 py-4 bg-neutral-50/80 dark:bg-neutral-600/80 backdrop-blur">
        <button type="button" onClick={() => router.push("/mission-control/clients")} className="px-5 py-2.5 rounded-xl text-sm font-bold text-neutral-400 dark:text-neutral-200 hover:bg-white dark:hover:bg-neutral-500 transition-colors">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors disabled:opacity-50">
          {saving ? "Saving…" : isEdit ? "Save Changes" : "Create Client"}
        </button>
      </div>
    </form>
  );
}
