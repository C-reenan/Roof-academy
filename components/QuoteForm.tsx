"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { cinematicEase } from "@/lib/motion";

// ── Make.com webhook URL ──────────────────────────────────────────────────────
const WEBHOOK_URL = "https://hook.eu1.make.com/s9hszhgf3gkm5641o6hdsk17joy5bym5";
// ─────────────────────────────────────────────────────────────────────────────

type Status = "idle" | "sending" | "success" | "error";

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [files, setFiles]   = useState<File[]>([]);
  const fileInputRef        = useRef<HTMLInputElement>(null);

  function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) setFiles(Array.from(e.target.files));
  }

  function removeFile(index: number) {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    // keep the input in sync
    if (fileInputRef.current) {
      const dt = new DataTransfer();
      updated.forEach(f => dt.items.add(f));
      fileInputRef.current.files = dt.files;
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    try {
      const form = e.currentTarget;
      const data = new FormData(form);
      // Re-attach the managed file list
      data.delete("photos");
      files.forEach(f => data.append("photos", f));

      await fetch(WEBHOOK_URL, { method: "POST", body: data });
      setStatus("success");
      setFiles([]);
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: cinematicEase }}
        className="flex flex-col items-center gap-5 rounded-2xl border border-blue-light/[0.18] bg-white/[0.04] px-8 py-16 text-center"
      >
        <svg width="52" height="52" viewBox="0 0 56 56" fill="none" aria-hidden>
          <motion.circle
            cx="28" cy="28" r="24"
            stroke="#B1C0DA" strokeWidth="2" fill="rgba(177,192,218,0.08)"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: cinematicEase }}
          />
          <motion.path
            d="M16 28 L25 37 L40 20"
            stroke="#B1C0DA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: cinematicEase, delay: 0.4 }}
          />
        </svg>
        <p className="text-xl font-semibold text-white">Quote request sent!</p>
        <p className="max-w-sm text-[15px] text-steel">
          We&apos;ll review your details and be in touch within one working day with a free, no-obligation quote.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-[13px] text-blue-light/70 underline underline-offset-4 hover:text-white transition-colors"
        >
          Submit another request
        </button>
      </motion.div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-blue-light/[0.18] bg-white/[0.04] px-4 py-3.5 text-[14px] text-white placeholder-steel/50 outline-none transition focus:border-blue-light/50 focus:bg-white/[0.07]";
  const labelClass =
    "text-[11px] font-semibold uppercase tracking-[0.22em] text-steel";

  return (
    <form
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      className="flex flex-col gap-4"
    >
      {/* Name + Phone */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Your name</label>
          <input name="name" placeholder="e.g. James Whitmore" required className={inputClass} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Phone number</label>
          <input name="phone" placeholder="e.g. 07700 900000" required className={inputClass} />
        </div>
      </div>

      {/* Email + Postcode */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Email address</label>
          <input name="email" type="email" placeholder="you@email.com" required className={inputClass} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Postal code</label>
          <input name="postal_code" placeholder="e.g. B33 8DU" required className={inputClass} />
        </div>
      </div>

      {/* Service */}
      <div className="flex flex-col gap-1.5">
        <label className={labelClass}>Service needed</label>
        <input
          name="service_needed"
          placeholder="e.g. Flat roof replacement, chimney repoint…"
          required
          className={inputClass}
        />
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label className={labelClass}>Tell us about the job</label>
        <textarea
          name="message"
          placeholder="Describe the issue or work needed — as much detail as you like."
          rows={4}
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Photo upload */}
      <div className="flex flex-col gap-2">
        <label className={labelClass}>
          Photos{" "}
          <span className="normal-case tracking-normal font-normal text-steel/60">
            (optional — helps us quote accurately)
          </span>
        </label>

        {/* Drop zone */}
        <label
          className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed px-6 py-7 text-center transition
            ${files.length > 0
              ? "border-blue-light/40 bg-white/[0.05]"
              : "border-blue-light/[0.22] bg-white/[0.02] hover:border-blue-light/40 hover:bg-white/[0.04]"
            }`}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"
              stroke="#B1C0DA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[13px] text-steel">
            {files.length > 0
              ? `${files.length} photo${files.length > 1 ? "s" : ""} selected — click to add more`
              : "Click to upload photos"}
          </span>
          <input
            ref={fileInputRef}
            type="file"
            name="photos"
            multiple
            accept="image/*"
            onChange={handleFiles}
            className="sr-only"
          />
        </label>

        {/* Thumbnail previews */}
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: cinematicEase }}
            className="grid grid-cols-3 gap-2 sm:grid-cols-4"
          >
            {files.map((file, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden rounded-xl border border-blue-light/[0.18]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                  className="h-full w-full object-cover"
                />
                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/50 group-hover:opacity-100"
                  aria-label={`Remove ${file.name}`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
                {/* File name tooltip */}
                <div className="absolute inset-x-0 bottom-0 truncate bg-black/60 px-1.5 py-1 text-[10px] text-white/80 opacity-0 transition-opacity group-hover:opacity-100">
                  {file.name}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Error */}
      {status === "error" && (
        <p className="text-[13px] text-red-400">
          Something went wrong — please try again or call us on{" "}
          <a href="tel:+447368460568" className="underline">07368 460 568</a>.
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "sending"}
        className="group relative mt-2 inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-navy-deep transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        <span className="relative z-10">
          {status === "sending" ? "Sending…" : "Request your free quote"}
        </span>
        {status !== "sending" && (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
            className="relative z-10 transition-transform group-hover:translate-x-1" aria-hidden>
            <path d="M2 7h10m0 0L8 3m4 4L8 11" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </button>

      <p className="text-center text-[12px] text-steel/60">
        No commitment. We&apos;ll respond within one working day.
      </p>
    </form>
  );
}
