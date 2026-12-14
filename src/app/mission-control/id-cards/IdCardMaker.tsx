"use client";

/* eslint-disable @next/next/no-img-element -- card art must be plain <img> so it prints at true size */
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthProvider";
import MissionControlShell from "../_components/MissionControlShell";

/* Frontend only: nothing here is sent to the API or stored. Details and the
   photo live in component state and are gone when the page is left. */

type Fields = {
  name: string; role: string; eid: string; blood: string;
  joined: string; valid: string; phone: string; emg: string;
};

const EMPTY: Fields = { name: "", role: "", eid: "", blood: "", joined: "", valid: "", phone: "", emg: "" };

const FIELDS: { key: keyof Fields; label: string; placeholder: string; half?: boolean }[] = [
  { key: "name", label: "Full name", placeholder: "Full name" },
  { key: "role", label: "Designation", placeholder: "Designation" },
  { key: "eid", label: "Employee ID", placeholder: "WGL-001", half: true },
  { key: "blood", label: "Blood group", placeholder: "B+", half: true },
  { key: "joined", label: "Joined", placeholder: "Jan 2026", half: true },
  { key: "valid", label: "Valid till", placeholder: "Dec 2027", half: true },
  { key: "phone", label: "Phone", placeholder: "+91 …" },
  { key: "emg", label: "Emergency contact", placeholder: "+91 …" },
];

const inputCls =
  "w-full px-3 py-2 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-white dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200";

/* Thin ribbon lines along the top edge, echoing the W in the logo. */
const LINE_PATHS = Array.from({ length: 7 }, (_, i) => {
  const o = i * 7;
  return `M-10 ${52 - o} C 110 ${24 - o}, 230 ${58 - o}, 350 ${32 - o} S 500 ${0 - o}, 560 ${14 - o}`;
});

function Lines() {
  return (
    <svg className="idc-lines" viewBox="0 0 540 65" preserveAspectRatio="none" fill="none" stroke="#D6E3FB" strokeWidth="1" aria-hidden="true">
      {LINE_PATHS.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

const noopSubscribe = () => () => {};

function show(v: string, fallback = "—") {
  return v.trim() || fallback;
}

function CardFront({ f, photo }: { f: Fields; photo: string }) {
  return (
    <div className="idc-card">
      <Lines />
      <div className="idc-slot" />
      <div className="idc-lock">
        <img src="/images/loo.png" alt="" />
        <span><b>wag</b>logy</span>
      </div>
      <div className={`idc-photo ${photo ? "has" : ""}`} style={photo ? { backgroundImage: `url("${photo}")` } : undefined}>Photo</div>
      <div className="idc-who">
        <div className={`idc-name ${f.name.trim() ? "" : "idc-empty"}`}>{show(f.name, "Full name")}</div>
        <div className={`idc-role ${f.role.trim() ? "" : "idc-empty"}`}>{show(f.role, "Designation")}</div>
      </div>
      <div className="idc-strip">
        <img className="idc-sil" src="/images/id-card/logo-silhouette.png" alt="" />
        <div>Employee ID<strong>{show(f.eid)}</strong></div>
        <div className="idc-right">Blood group<strong>{show(f.blood)}</strong></div>
      </div>
    </div>
  );
}

function CardBack({ f }: { f: Fields }) {
  const rows: [string, string][] = [["Phone", f.phone], ["Emergency", f.emg], ["Joined", f.joined], ["Valid till", f.valid]];
  return (
    <div className="idc-card">
      <Lines />
      <div className="idc-slot" />
      <div className="idc-bk">
        <h3>If found, please return to</h3>
        <div className="idc-co">Tech Waglogy LLP</div>
        <div className="idc-ad">Tadong, Gangtok, Sikkim 737102</div>
        <dl>
          {rows.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{show(value)}</dd></div>
          ))}
        </dl>
      </div>
      <div className="idc-qr"><img src="/images/id-card/qr-waglogy.svg" alt="QR code to waglogy.com" /><span>waglogy.com</span></div>
      <div className="idc-sign">Authorised signatory</div>
      <div className="idc-strip idc-strip-b">
        <img className="idc-sil idc-sil-b" src="/images/id-card/logo-silhouette.png" alt="" />
        <div className="idc-l1">Tech Waglogy LLP · LLPIN ACI-0335</div>
        <div className="idc-l2">+91 97338 14168 · waglogy.com</div>
      </div>
    </div>
  );
}

export default function IdCardMaker({ fontClass }: { fontClass: string }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [f, setF] = useState<Fields>(EMPTY);
  const [photo, setPhoto] = useState("");
  const [fileKey, setFileKey] = useState(0);
  // true only in the browser, so the print portal never renders on the server
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  // Release the in-memory photo when it is replaced or the page is left.
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);

  function set(key: keyof Fields, value: string) {
    setF((prev) => ({ ...prev, [key]: value }));
  }

  function pickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setPhoto(URL.createObjectURL(file));
  }

  function clearAll() {
    setF(EMPTY);
    setPhoto("");
    setFileKey((k) => k + 1);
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
      <style>{CARD_CSS}</style>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-black text-neutral-600 dark:text-white">ID Cards</h2>
          <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">
            Fill in one person, then print or save as PDF. Nothing is saved — details clear when you leave this page.
          </p>
        </div>
        <div className="flex gap-3">
          <button onClick={clearAll} className="px-5 py-2.5 rounded-xl border border-neutral-100 dark:border-neutral-500 text-neutral-600 dark:text-white text-sm font-bold hover:bg-neutral-50 dark:hover:bg-neutral-600 transition-colors">
            Clear
          </button>
          <button onClick={() => window.print()} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
            Print / Save as PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[360px_minmax(0,1fr)] gap-6 items-start">
        <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6 space-y-4">
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Photo</span>
            <input key={fileKey} id="idc-photo" type="file" accept="image/*" onChange={pickPhoto}
              className="mt-1.5 block w-full text-sm text-neutral-500 dark:text-neutral-200 file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0 file:bg-primary-50 file:text-primary-200 file:font-semibold" />
          </label>
          <div className="grid grid-cols-2 gap-4">
            {FIELDS.map((fd) => (
              <label key={fd.key} className={`block ${fd.half ? "" : "col-span-2"}`}>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">{fd.label}</span>
                <input id={`idc-${fd.key}`} value={f[fd.key]} onChange={(e) => set(fd.key, e.target.value)} placeholder={fd.placeholder} maxLength={60} className={`mt-1.5 ${inputCls}`} />
              </label>
            ))}
          </div>
          <p className="text-xs text-neutral-300 dark:text-neutral-200 leading-relaxed">
            In the print dialog set margins to <strong>None</strong>. Pages come out at 54 × 85.6 mm (CR80): front, then back.
          </p>
        </div>

        <div className={`idc-stage ${fontClass}`}>
          <figure><CardFront f={f} photo={photo} /><figcaption>Front</figcaption></figure>
          <figure><CardBack f={f} /><figcaption>Back</figcaption></figure>
        </div>
      </div>

      {mounted && createPortal(
        <div className={`idc-print ${fontClass}`}>
          <CardFront f={f} photo={photo} />
          <CardBack f={f} />
        </div>,
        document.body,
      )}
    </MissionControlShell>
  );
}

/* Rendered only while this page is mounted, so @page never leaks to other admin pages. */
const CARD_CSS = `
.idc-stage { display:flex; flex-wrap:wrap; gap:32px; justify-content:center; padding:32px 16px; border-radius:16px; background:#eef2f7; }
.dark .idc-stage { background:#0f172a; }
.idc-stage figure { text-align:center; margin:0; }
.idc-stage figcaption { margin-top:12px; font-size:12px; color:var(--mc-muted); }
.idc-stage .idc-card { zoom:1.5; border-radius:3mm; box-shadow:0 1px 2px rgba(15,23,42,.08), 0 8px 24px rgba(15,23,42,.10); }
@media (max-width:640px) { .idc-stage .idc-card { zoom:1.3; } }

.idc-card { width:54mm; height:85.6mm; position:relative; overflow:hidden; background:#fff; color:#0F172A; text-align:left; font-family:var(--font-inter), Inter, system-ui, sans-serif; }
.idc-card * { box-sizing:border-box; }
.idc-lines { position:absolute; left:0; top:0; width:100%; height:6.5mm; }
.idc-slot { position:absolute; left:50%; top:3mm; width:11mm; height:2.2mm; margin-left:-5.5mm; border-radius:1.1mm; border:.25mm solid #CBD5E1; background:#fff; z-index:3; }
.idc-lock { position:absolute; left:0; right:0; top:8mm; display:flex; justify-content:center; align-items:center; gap:1.1mm; z-index:1; }
.idc-lock img { height:4.2mm; width:auto; }
.idc-lock span { font:600 4.5mm/1 var(--font-idcard-logo), Outfit, sans-serif; letter-spacing:-.035em; color:#0F172A; }
.idc-lock b { font-weight:600; color:#2563EB; }
.idc-photo { position:absolute; left:50%; top:15mm; width:28mm; height:34mm; margin-left:-14mm; border-radius:2.6mm; background:#E2E8F0 center 20% / cover no-repeat;
  border:.8mm solid #fff; box-shadow:0 0 0 .25mm #E2E8F0; z-index:2; display:grid; place-items:center; color:#94A3B8; font-size:2.3mm; font-weight:500; }
.idc-photo.has { color:transparent; }
.idc-who { position:absolute; left:4mm; right:4mm; top:53.5mm; text-align:center; }
.idc-name { font-size:5mm; font-weight:800; letter-spacing:-.035em; line-height:1.04; color:#0F172A; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
.idc-role { margin-top:1mm; font-size:2.5mm; font-weight:600; color:#2563EB; }
.idc-empty { opacity:.45; }
.idc-strip { position:absolute; left:0; right:0; bottom:0; height:14.5mm; background:#2563EB; color:#fff; overflow:hidden; display:flex; align-items:center; justify-content:space-between; padding:0 5mm; }
.idc-strip > div { position:relative; z-index:1; font-size:1.8mm; color:#BFDBFE; }
.idc-strip strong { display:block; margin-top:.4mm; font-size:3.4mm; font-weight:700; letter-spacing:-.01em; color:#fff; }
.idc-strip .idc-right { text-align:right; }
.idc-sil { position:absolute; width:62mm; height:auto; right:-20mm; bottom:-9mm; max-width:none; }
.idc-strip-b { display:block; padding:3.2mm 5mm 0; }
.idc-sil-b { right:auto; left:-14mm; }
.idc-l1 { font-size:1.8mm; color:#BFDBFE; }
.idc-strip-b .idc-l2 { margin-top:.9mm; font-size:2.5mm; font-weight:700; color:#fff; }

.idc-bk { position:relative; padding:9mm 5mm 0; }
.idc-bk h3 { margin:0; font-size:1.9mm; font-weight:500; color:#475569; letter-spacing:0; }
.idc-co { margin-top:.9mm; font-size:3.4mm; font-weight:800; letter-spacing:-.02em; }
.idc-ad { margin-top:.6mm; font-size:2.2mm; line-height:1.4; color:#475569; }
.idc-bk dl { margin:3.6mm 0 0; display:grid; grid-template-columns:1fr 1fr; gap:2.6mm 2mm; }
.idc-bk dt { font-size:1.8mm; color:#475569; }
.idc-bk dd { margin:.3mm 0 0; font-size:2.2mm; font-weight:700; white-space:nowrap; letter-spacing:-.01em; }
.idc-sign { position:absolute; left:5mm; top:58mm; width:22mm; border-top:.25mm solid #0F172A; padding-top:1mm; font-size:1.8mm; color:#475569; }
.idc-qr { position:absolute; right:5mm; top:44mm; width:16mm; text-align:center; }
.idc-qr img { width:16mm; height:16mm; display:block; }
.idc-qr span { display:block; margin-top:.6mm; font-size:1.6mm; color:#475569; }

.idc-print { display:none; }
@page { size:54mm 85.6mm; margin:0; }
@media print {
  html, body { background:#fff !important; margin:0 !important; }
  body > *:not(.idc-print) { display:none !important; }
  .idc-print { display:block; }
  .idc-print .idc-card { break-after:page; page-break-after:always; }
  .idc-print .idc-card:last-child { break-after:auto; page-break-after:auto; }
  * { -webkit-print-color-adjust:exact; print-color-adjust:exact; }
}
`;
