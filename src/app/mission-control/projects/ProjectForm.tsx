"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import ImageUpload from "@/components/ui/ImageUpload";
import GalleryUpload from "@/components/ui/GalleryUpload";

interface ProjectFormData {
  title: string;
  tag: string;
  description: string;
  metric: string;
  metricLabel: string;
  image: string;
  color: "primary" | "accent";
  heroImage: string;
  client: string;
  timeline: string;
  year: string;
  services: string;
  liveUrl: string;
  overview: string;
  challenge: string;
  solution: string;
  results: { metric: string; label: string }[];
  techStack: string;
  testimonialQuote: string;
  testimonialAuthor: string;
  testimonialRole: string;
  galleryImages: string[];
  priority: number;
  isPublished: boolean;
}

const emptyForm: ProjectFormData = {
  title: "",
  tag: "",
  description: "",
  metric: "",
  metricLabel: "",
  image: "",
  color: "primary",
  heroImage: "",
  client: "",
  timeline: "",
  year: "",
  services: "",
  liveUrl: "",
  overview: "",
  challenge: "",
  solution: "",
  results: [{ metric: "", label: "" }],
  techStack: "",
  testimonialQuote: "",
  testimonialAuthor: "",
  testimonialRole: "",
  galleryImages: [],
  priority: 0,
  isPublished: true,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function formFromProject(p: any): ProjectFormData {
  return {
    title: p.title || "",
    tag: p.tag || "",
    description: p.description || "",
    metric: p.metric || "",
    metricLabel: p.metricLabel || "",
    image: p.image || "",
    color: p.color || "primary",
    heroImage: p.heroImage || "",
    client: p.client || "",
    timeline: p.timeline || "",
    year: p.year || "",
    services: (p.services || []).join(", "),
    liveUrl: p.liveUrl || "",
    overview: p.overview || "",
    challenge: p.challenge || "",
    solution: p.solution || "",
    results: p.results?.length ? p.results : [{ metric: "", label: "" }],
    techStack: (p.techStack || []).join(", "),
    testimonialQuote: p.testimonial?.quote || "",
    testimonialAuthor: p.testimonial?.author || "",
    testimonialRole: p.testimonial?.role || "",
    galleryImages: p.galleryImages || [],
    priority: p.priority || 0,
    isPublished: p.isPublished ?? true,
  };
}

function formToPayload(form: ProjectFormData) {
  return {
    title: form.title,
    tag: form.tag,
    description: form.description,
    metric: form.metric,
    metricLabel: form.metricLabel,
    image: form.image,
    color: form.color,
    heroImage: form.heroImage,
    client: form.client,
    timeline: form.timeline,
    year: form.year,
    services: form.services.split(",").map((s) => s.trim()).filter(Boolean),
    liveUrl: form.liveUrl,
    overview: form.overview,
    challenge: form.challenge,
    solution: form.solution,
    results: form.results.filter((r) => r.metric || r.label),
    techStack: form.techStack.split(",").map((s) => s.trim()).filter(Boolean),
    testimonial: {
      quote: form.testimonialQuote,
      author: form.testimonialAuthor,
      role: form.testimonialRole,
    },
    galleryImages: form.galleryImages,
    priority: form.priority,
    isPublished: form.isPublished,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ProjectForm({ project }: { project?: any }) {
  const isEdit = !!project;
  const { token } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState<ProjectFormData>(
    project ? formFromProject(project) : emptyForm
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function update<K extends keyof ProjectFormData>(key: K, value: ProjectFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateResult(index: number, field: "metric" | "label", value: string) {
    const newResults = [...form.results];
    newResults[index] = { ...newResults[index], [field]: value };
    setForm((prev) => ({ ...prev, results: newResults }));
  }

  function addResult() {
    setForm((prev) => ({ ...prev, results: [...prev.results, { metric: "", label: "" }] }));
  }

  function removeResult(index: number) {
    setForm((prev) => ({ ...prev, results: prev.results.filter((_, i) => i !== index) }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setError("");
    setSaving(true);

    try {
      const payload = formToPayload(form);
      if (isEdit) {
        await apiClient(`/api/v1/projects/${project._id}`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
      } else {
        await apiClient("/api/v1/projects", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
      }
      router.push("/mission-control/projects");
    } catch {
      setError(isEdit ? "Failed to update project" : "Failed to create project");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-neutral-50 dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-transparent transition-all";
  const labelClass =
    "block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <p className="text-sm text-red-600 dark:text-red-400 font-medium">{error}</p>
        </div>
      )}

      {/* Basic Info */}
      <section className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6">
        <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-6">Basic Info</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className={labelClass}>Title *</label>
            <input type="text" required value={form.title} onChange={(e) => update("title", e.target.value)} className={inputClass} placeholder="Vogue Apparel Checkout" />
          </div>
          <div>
            <label className={labelClass}>Tag *</label>
            <input type="text" required value={form.tag} onChange={(e) => update("tag", e.target.value)} className={inputClass} placeholder="E-Commerce" />
          </div>
          <div>
            <label className={labelClass}>Color</label>
            <select value={form.color} onChange={(e) => update("color", e.target.value as "primary" | "accent")} className={inputClass}>
              <option value="primary">Primary (Blue)</option>
              <option value="accent">Accent (Orange)</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Short Description *</label>
            <textarea required value={form.description} onChange={(e) => update("description", e.target.value)} className={inputClass} rows={2} placeholder="Redesigned the checkout flow to reduce cart abandonment..." />
          </div>
          <div>
            <label className={labelClass}>Metric</label>
            <input type="text" value={form.metric} onChange={(e) => update("metric", e.target.value)} className={inputClass} placeholder="+312%" />
          </div>
          <div>
            <label className={labelClass}>Metric Label</label>
            <input type="text" value={form.metricLabel} onChange={(e) => update("metricLabel", e.target.value)} className={inputClass} placeholder="conversion" />
          </div>
          <div>
            <label className={labelClass}>Priority</label>
            <input type="number" min={0} value={form.priority} onChange={(e) => update("priority", parseInt(e.target.value) || 0)} className={inputClass} />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.isPublished} onChange={(e) => update("isPublished", e.target.checked)} className="w-5 h-5 rounded border-neutral-200 text-primary-200 focus:ring-primary-200" />
              <span className="text-sm font-bold text-neutral-500 dark:text-white">Published</span>
            </label>
          </div>
        </div>
      </section>

      {/* Images */}
      <section className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6">
        <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-6">Images</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ImageUpload
            label="Card Image"
            value={form.image}
            token={token || ""}
            onChange={(url) => update("image", url)}
            folder="projects/cards"
          />
          <ImageUpload
            label="Hero Image"
            value={form.heroImage}
            token={token || ""}
            onChange={(url) => update("heroImage", url)}
            folder="projects/heroes"
          />
          <div className="md:col-span-2">
            <GalleryUpload
              label="Gallery Images"
              value={form.galleryImages}
              token={token || ""}
              onChange={(urls) => update("galleryImages", urls)}
              folder="projects/gallery"
              max={10}
            />
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6">
        <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-6">Project Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Client Name</label>
            <input type="text" value={form.client} onChange={(e) => update("client", e.target.value)} className={inputClass} placeholder="Vogue Apparel" />
          </div>
          <div>
            <label className={labelClass}>Timeline</label>
            <input type="text" value={form.timeline} onChange={(e) => update("timeline", e.target.value)} className={inputClass} placeholder="8 Weeks" />
          </div>
          <div>
            <label className={labelClass}>Year</label>
            <input type="text" value={form.year} onChange={(e) => update("year", e.target.value)} className={inputClass} placeholder="2025" />
          </div>
          <div>
            <label className={labelClass}>Live URL</label>
            <input type="text" value={form.liveUrl} onChange={(e) => update("liveUrl", e.target.value)} className={inputClass} placeholder="https://example.com" />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Services (comma-separated)</label>
            <input type="text" value={form.services} onChange={(e) => update("services", e.target.value)} className={inputClass} placeholder="Web Development, UI / UX, AI & Automation" />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Tech Stack (comma-separated)</label>
            <input type="text" value={form.techStack} onChange={(e) => update("techStack", e.target.value)} className={inputClass} placeholder="Next.js, Tailwind CSS, PostgreSQL" />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6">
        <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-6">Content</h3>
        <div className="space-y-5">
          <div>
            <label className={labelClass}>Overview</label>
            <textarea value={form.overview} onChange={(e) => update("overview", e.target.value)} className={inputClass} rows={4} placeholder="Project overview..." />
          </div>
          <div>
            <label className={labelClass}>Challenge</label>
            <textarea value={form.challenge} onChange={(e) => update("challenge", e.target.value)} className={inputClass} rows={4} placeholder="What was the challenge..." />
          </div>
          <div>
            <label className={labelClass}>Solution</label>
            <textarea value={form.solution} onChange={(e) => update("solution", e.target.value)} className={inputClass} rows={4} placeholder="How we solved it..." />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-black text-neutral-600 dark:text-white">Results</h3>
          <button type="button" onClick={addResult} className="text-sm font-bold text-primary-200 hover:text-primary-300 transition-colors">
            + Add Result
          </button>
        </div>
        <div className="space-y-3">
          {form.results.map((result, i) => (
            <div key={i} className="flex items-center gap-3">
              <input type="text" value={result.metric} onChange={(e) => updateResult(i, "metric", e.target.value)} className={inputClass} placeholder="+312%" />
              <input type="text" value={result.label} onChange={(e) => updateResult(i, "label", e.target.value)} className={inputClass} placeholder="Conversion Rate" />
              {form.results.length > 1 && (
                <button type="button" onClick={() => removeResult(i)} className="w-10 h-10 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6">
        <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-6">Testimonial</h3>
        <div className="space-y-5">
          <div>
            <label className={labelClass}>Quote</label>
            <textarea value={form.testimonialQuote} onChange={(e) => update("testimonialQuote", e.target.value)} className={inputClass} rows={3} placeholder="What the client said..." />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Author</label>
              <input type="text" value={form.testimonialAuthor} onChange={(e) => update("testimonialAuthor", e.target.value)} className={inputClass} placeholder="Priya Sharma" />
            </div>
            <div>
              <label className={labelClass}>Role</label>
              <input type="text" value={form.testimonialRole} onChange={(e) => update("testimonialRole", e.target.value)} className={inputClass} placeholder="CEO, Vogue Apparel" />
            </div>
          </div>
        </div>
      </section>

      {/* Submit */}
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="px-8 py-3 rounded-xl bg-primary-200 hover:bg-primary-300 text-white font-bold text-sm transition-colors disabled:opacity-50"
        >
          {saving ? "Saving..." : isEdit ? "Update Project" : "Create Project"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/mission-control/projects")}
          className="px-8 py-3 rounded-xl border border-neutral-100 dark:border-neutral-500 text-neutral-400 dark:text-neutral-200 font-bold text-sm hover:bg-neutral-50 dark:hover:bg-neutral-600 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
