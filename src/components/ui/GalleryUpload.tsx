"use client";

import { useState, useRef } from "react";
import Image from "next/image";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";

interface GalleryUploadProps {
  label: string;
  value: string[];
  token: string;
  onChange: (urls: string[]) => void;
  folder?: string;
  max?: number;
}

export default function GalleryUpload({ label, value, token, onChange, folder = "projects/gallery", max = 10 }: GalleryUploadProps) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function uploadFiles(files: FileList) {
    setUploading(true);
    try {
      const formData = new FormData();
      const filesToUpload = Array.from(files).slice(0, max - value.length);
      filesToUpload.forEach((file) => formData.append("images", file));
      formData.append("folder", folder);

      const res = await fetch(`${API_BASE_URL}/api/v1/upload/multiple`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");

      const data = await res.json();
      const newUrls = data.data.map((d: { url: string }) => d.url);
      onChange([...value, ...newUrls]);
    } catch {
      alert("Failed to upload images. Check your Cloudinary config.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) uploadFiles(e.target.files);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) uploadFiles(e.dataTransfer.files);
  }

  function removeImage(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-2">
        {label}
      </label>

      {/* Existing images grid */}
      {value.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
          {value.map((url, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden border border-neutral-100 dark:border-neutral-500 group h-32">
              <Image src={url} alt={`Gallery ${i + 1}`} fill className="object-cover" sizes="200px" />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload area */}
      {value.length < max && (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          className="rounded-xl border-2 border-dashed border-neutral-100 dark:border-neutral-500 hover:border-primary-200 hover:bg-primary-50/50 dark:hover:bg-primary-600/10 p-6 text-center cursor-pointer transition-colors"
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-neutral-300 dark:text-neutral-200 font-medium">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1">
              <svg className="w-6 h-6 text-neutral-200 dark:text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              <p className="text-sm text-neutral-400 dark:text-neutral-200 font-medium">
                Add gallery images
              </p>
              <p className="text-xs text-neutral-200 dark:text-neutral-300">
                {value.length}/{max} images — select multiple files
              </p>
            </div>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
