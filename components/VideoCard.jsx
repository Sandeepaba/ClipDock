"use client";
import { motion } from "framer-motion";
import { formatDuration } from "@/lib/api";

export default function VideoCard({ info, quality, setQuality, onDownload, busy }) {
  const options = ["best", ...info.qualities];
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="mt-8 grid gap-5 rounded-3xl border-2 border-ink bg-white p-4 shadow-[6px_6px_0_0_#0F172A] sm:grid-cols-[220px_1fr] sm:p-5">
      <div className="relative overflow-hidden rounded-2xl bg-line">
        {info.thumbnail ? (
          // referrerPolicy: some CDNs (Instagram) refuse to show images with a referrer
          <img src={info.thumbnail} alt="" referrerPolicy="no-referrer" className="aspect-video w-full object-cover sm:aspect-[3/4] sm:h-full" />
        ) : <div className="aspect-video" />}
        {info.duration ? (
          <span className="absolute bottom-2 right-2 rounded bg-ink/85 px-2 py-0.5 text-xs font-semibold text-white">{formatDuration(info.duration)}</span>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-col">
        <p className="text-sm font-semibold text-cobalt">{info.platform}</p>
        <h2 className="mt-1 line-clamp-2 font-display text-xl font-bold leading-snug">{info.title}</h2>
        {info.uploader && <p className="mt-1 text-sm text-mute">by {info.uploader}</p>}

        <fieldset className="mt-5">
          <legend className="mb-2 text-sm font-semibold">Video quality</legend>
          <div className="flex flex-wrap gap-2">
            {options.map((q) => (
              <button key={q} onClick={() => setQuality(String(q))} aria-pressed={quality === String(q)}
                className={`rounded-lg border-2 px-3 py-1.5 text-sm font-semibold transition ${quality === String(q) ? "border-cobalt bg-cobalt text-white" : "border-line hover:border-ink"}`}>
                {q === "best" ? "Best" : `${q}p`}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => onDownload("video")} disabled={!!busy}
            className="rounded-xl bg-sun px-5 py-3 font-bold text-ink transition hover:brightness-95 active:translate-y-0.5 disabled:opacity-60">
            {busy === "video" ? "Preparing MP4…" : "Download MP4"}
          </button>
          <button onClick={() => onDownload("audio")} disabled={!!busy}
            className="rounded-xl border-2 border-ink px-5 py-3 font-bold transition hover:bg-ink hover:text-paper disabled:opacity-60">
            {busy === "audio" ? "Preparing MP3…" : "Download MP3"}
          </button>
          {info.thumbnail && (
            <a href={info.thumbnail} target="_blank" rel="noreferrer" className="px-2 py-3 text-sm font-semibold text-mute underline underline-offset-4 hover:text-ink">
              Open thumbnail
            </a>
          )}
        </div>
        {busy && <p className="mt-3 text-sm text-mute">The server is fetching and converting the file. Longer videos take a little while.</p>}
      </div>
    </motion.section>
  );
}
