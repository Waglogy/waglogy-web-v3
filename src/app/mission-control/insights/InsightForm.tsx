"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import ImageUpload from "@/components/ui/ImageUpload";

interface ContentBlock {
  type: "paragraph" | "heading";
  text: string;
}

interface InsightFormData {
  title: string;
  category: string;
  excerpt: string;
  date: string;
  image: string;
  heroImage: string;
  featured: boolean;
  authorName: string;
  authorRole: string;
  content: ContentBlock[];
  relatedSlugs: string;
  isPublished: boolean;
  priority: number;
}

const emptyForm: InsightFormData = {
  title: "",
  category: "",
  excerpt: "",
  date: new Date().toISOString().split("T")[0],
  image: "",
  heroImage: "",
  featured: false,
  authorName: "Waglogy Team",
  authorRole: "Engineering",
  content: [{ type: "paragraph", text: "" }],
  relatedSlugs: "",
  isPublished: true,
  priority: 0,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function formFromInsight(p: any): InsightFormData {
  return {
    title: p.title || "",
    category: p.category || "",
    excerpt: p.excerpt || "",
    date: p.date ? new Date(p.date).toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
    image: p.image || "",
    heroImage: p.heroImage || "",
    featured: p.featured || false,
    authorName: p.author?.name || "Waglogy Team",
    authorRole: p.author?.role || "Engineering",
    content: p.content?.length ? p.content : [{ type: "paragraph", text: "" }],
    relatedSlugs: (p.relatedSlugs || []).join(", "),
    isPublished: p.isPublished ?? true,
    priority: p.priority || 0,
  };
}

function formToPayload(form: InsightFormData) {
  return {
    title: form.title,
    category: form.category,
    excerpt: form.excerpt,
    date: new Date(form.date).toISOString(),
    image: form.image,
    heroImage: form.heroImage,
    featured: form.featured,
    author: { name: form.authorName, role: form.authorRole },
    content: form.content.filter((b) => b.text.trim()),
    relatedSlugs: form.relatedSlugs.split(",").map((s) => s.trim()).filter(Boolean),
    isPublished: form.isPublished,
    priority: form.priority,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function InsightForm({ insight }: { insight?: any }) {
  const isEdit = !!insight;
  const { token } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState<InsightFormData>(
    insight ? formFromInsight(insight) : emptyForm
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function update<K extends keyof InsightFormData>(key: K, value: InsightFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateBlock(index: number, field: keyof ContentBlock, value: string) {
    const blocks = [...form.content];
    blocks[index] = { ...blocks[index], [field]: value };
    setForm((prev) => ({ ...prev, content: blocks }));
  }

  function addBlock(type: "paragraph" | "heading") {
    setForm((prev) => ({ ...prev, content: [...prev.content, { type, text: "" }] }));
  }

  function removeBlock(index: number) {
    setForm((prev) => ({ ...prev, content: prev.content.filter((_, i) => i !== index) }));
  }

  function moveBlock(index: number, direction: "up" | "down") {
    const blocks = [...form.content];
    const swapIndex = direction === "up" ? index - 1 : index + 1;
    if (swapIndex < 0 || swapIndex >= blocks.length) return;
    [blocks[index], blocks[swapIndex]] = [blocks[swapIndex], blocks[index]];
    setForm((prev) => ({ ...prev, content: blocks }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setError("");
    setSaving(true);

    try {
      const payload = formToPayload(form);
      if (isEdit) {
        await apiClient(`/api/v1/insights/${insight._id}`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
      } else {
        await apiClient("/api/v1/insights", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
      }
      router.push("/mission-control/insights");
    } catch {
      setError(isEdit ? "Failed to update insight" : "Failed to create insight");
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
            <input type="text" required value={form.title} onChange={(e) => update("title", e.target.value)} className={inputClass} placeholder="Why Your Website Is Losing Customers" />
          </div>
          <div>
            <label className={labelClass}>Category *</label>
            <input type="text" required value={form.category} onChange={(e) => update("category", e.target.value)} className={inputClass} placeholder="UX & Design" />
          </div>
          <div>
            <label className={labelClass}>Date</label>
            <input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className={inputClass} />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Excerpt</label>
            <textarea value={form.excerpt} onChange={(e) => update("excerpt", e.target.value)} className={inputClass} rows={2} placeholder="Short summary for the card view (auto-generated from content if empty)" />
          </div>
          <div>
            <label className={labelClass}>Priority</label>
            <input type="number" min={0} value={form.priority} onChange={(e) => update("priority", parseInt(e.target.value) || 0)} className={inputClass} />
          </div>
          <div className="flex items-end gap-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.isPublished} onChange={(e) => update("isPublished", e.target.checked)} className="w-5 h-5 rounded border-neutral-200 text-primary-200 focus:ring-primary-200" />
              <span className="text-sm font-bold text-neutral-500 dark:text-white">Published</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => update("featured", e.target.checked)} className="w-5 h-5 rounded border-neutral-200 text-accent-200 focus:ring-accent-200" />
              <span className="text-sm font-bold text-neutral-500 dark:text-white">Featured</span>
            </label>
          </div>
        </div>
      </section>

      {/* Author */}
      <section className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6">
        <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-6">Author</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Name</label>
            <input type="text" value={form.authorName} onChange={(e) => update("authorName", e.target.value)} className={inputClass} placeholder="Waglogy Team" />
          </div>
          <div>
            <label className={labelClass}>Role</label>
            <input type="text" value={form.authorRole} onChange={(e) => update("authorRole", e.target.value)} className={inputClass} placeholder="Engineering" />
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
            folder="insights/cards"
          />
          <ImageUpload
            label="Hero Image"
            value={form.heroImage}
            token={token || ""}
            onChange={(url) => update("heroImage", url)}
            folder="insights/heroes"
          />
        </div>
      </section>

      {/* Content Blocks */}
      <section className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-black text-neutral-600 dark:text-white">Content</h3>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => addBlock("heading")} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-neutral-50 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200 hover:bg-primary-50 hover:text-primary-200 dark:hover:bg-primary-600/30 transition-colors border border-neutral-100 dark:border-neutral-500">
              + Heading
            </button>
            <button type="button" onClick={() => addBlock("paragraph")} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-neutral-50 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200 hover:bg-primary-50 hover:text-primary-200 dark:hover:bg-primary-600/30 transition-colors border border-neutral-100 dark:border-neutral-500">
              + Paragraph
            </button>
          </div>
        </div>
        <div className="space-y-4">
          {form.content.map((block, i) => (
            <div key={i} className="flex gap-3 items-start">
              {/* Block type indicator + move */}
              <div className="flex flex-col items-center gap-1 pt-3 shrink-0">
                <button type="button" onClick={() => moveBlock(i, "up")} disabled={i === 0} className="w-6 h-6 rounded text-neutral-300 hover:text-primary-200 disabled:opacity-30 transition-colors">
                  <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>
                </button>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${block.type === "heading" ? "bg-accent-50 dark:bg-accent-600/20 text-accent-200" : "bg-primary-50 dark:bg-primary-600/20 text-primary-200"}`}>
                  {block.type === "heading" ? "H" : "P"}
                </span>
                <button type="button" onClick={() => moveBlock(i, "down")} disabled={i === form.content.length - 1} className="w-6 h-6 rounded text-neutral-300 hover:text-primary-200 disabled:opacity-30 transition-colors">
                  <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </button>
              </div>

              {/* Text */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <select
                    value={block.type}
                    onChange={(e) => updateBlock(i, "type", e.target.value)}
                    className="text-xs font-bold text-neutral-300 dark:text-neutral-200 bg-transparent border-none focus:outline-none cursor-pointer"
                  >
                    <option value="heading">Heading</option>
                    <option value="paragraph">Paragraph</option>
                  </select>
                </div>
                <textarea
                  value={block.text}
                  onChange={(e) => updateBlock(i, "text", e.target.value)}
                  className={`${inputClass} ${block.type === "heading" ? "font-black text-base" : ""}`}
                  rows={block.type === "heading" ? 1 : 3}
                  placeholder={block.type === "heading" ? "Section heading..." : "Paragraph text..."}
                />
              </div>

              {/* Remove */}
              {form.content.length > 1 && (
                <button type="button" onClick={() => removeBlock(i)} className="mt-8 w-8 h-8 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors shrink-0">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6">
        <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-6">Related Posts</h3>
        <div>
          <label className={labelClass}>Related Slugs (comma-separated)</label>
          <input type="text" value={form.relatedSlugs} onChange={(e) => update("relatedSlugs", e.target.value)} className={inputClass} placeholder="why-your-website-is-losing-customers, ai-automation-for-small-business" />
          <p className="text-xs text-neutral-200 dark:text-neutral-300 mt-2">Enter the slugs of related insights, separated by commas</p>
        </div>
      </section>

      {/* Submit */}
      <div className="flex items-center gap-4">
        <button type="submit" disabled={saving} className="px-8 py-3 rounded-xl bg-primary-200 hover:bg-primary-300 text-white font-bold text-sm transition-colors disabled:opacity-50">
          {saving ? "Saving..." : isEdit ? "Update Insight" : "Create Insight"}
        </button>
        <button type="button" onClick={() => router.push("/mission-control/insights")} className="px-8 py-3 rounded-xl border border-neutral-100 dark:border-neutral-500 text-neutral-400 dark:text-neutral-200 font-bold text-sm hover:bg-neutral-50 dark:hover:bg-neutral-600 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
