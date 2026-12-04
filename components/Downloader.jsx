"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PLATFORMS, detectPlatform } from "@/lib/platforms";
import { API, api } from "@/lib/api";
import { useAuth } from "./AuthProvider";
import PlatformTabs from "./PlatformTabs";
import VideoCard from "./VideoCard";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };
const rise = { hidden: { y: "105%" }, show: { y: 0, transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1] } } };

export default function Downloader({ initialSlug = "all", lines = ["Paste a link.", "Get the file."], sub }) {
  const { token } = useAuth();
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(initialSlug);
  const [url, setUrl] = useState("");
  const [info, setInfo] = useState(null);
  const [quality, setQuality] = useState("best");
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [total, setTotal] = useState(null);

  useEffect(() => {
    api("/stats").then((d) => setTotal(d.total)).catch(() => {});
  }, []);

  const detected = url ? detectPlatform(url) : null;
  const tabPlatform = PLATFORMS.find((p) => p.slug === tab);
  const mismatch = detected && tabPlatform && detected.slug !== tabPlatform.slug;

  async function fetchInfo(link = url) {
    const target = link.trim();
    if (!target) return;
    setError(""); setInfo(null);
    if (!detectPlatform(target)) {
      setError("That link isn't from a supported site. Try YouTube, Instagram, TikTok, Snapchat, Facebook, X, Pinterest or Reddit.");
      return;
    }
    setLoading(true);
    try {
      const d = await api("/info", { method: "POST", body: { url: target } });
      setInfo({ ...d, url: target });
      setQuality("best");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function pasteFromClipboard() {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
      fetchInfo(text);
    } catch {
      setError("Clipboard is blocked by your browser. Paste the link into the box instead.");
    }
  }

  async function download(type) {
    setBusy(type); setError("");
    try {
      const qs = new URLSearchParams({ url: info.url, type, quality, title: info.title || "video" });
      const res = await fetch(`${API}/api/download?${qs}`);
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "Download failed.");
      }
      const blob = await res.blob();
      const cd = res.headers.get("content-disposition") || "";
      const match = cd.match(/filename="?([^";]+)"?/);
      const name = match ? match[1] : `video.${type === "audio" ? "mp3" : "mp4"}`;

      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objUrl; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(objUrl), 10000);

      api("/history", {
        method: "POST", token,
        body: { url: info.url, title: info.title, platform: info.platform, thumbnail: info.thumbnail, format: type, quality },
      }).then(() => api("/stats").then((d) => setTotal(d.total))).catch(() => {});
    } catch (e) {
      setError(e.message === "Failed to fetch" ? "Can't reach the server. Is the backend running?" : e.message);
    } finally {
      setBusy("");
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-5 pb-16 pt-12 sm:pt-20">
      <motion.h1 variants={stagger} initial={reduce ? false : "hidden"} animate="show"
        className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">
        {lines.map((l) => (
          <span key={l} className="block overflow-hidden pb-1">
            <motion.span variants={rise} className="block">{l}</motion.span>
          </span>
        ))}
      </motion.h1>
      <p className="mt-5 max-w-xl text-lg text-mute">
        {sub || "Works with YouTube Shorts, Instagram Reels, TikTok, Snapchat and more. Pick MP4 or MP3, in the quality you want."}
      </p>

      <div className="mt-8"><PlatformTabs value={tab} onChange={setTab} /></div>

      <form onSubmit={(e) => { e.preventDefault(); fetchInfo(); }}
        className="mt-4 flex flex-col gap-3 rounded-3xl border-2 border-ink bg-white p-2 sm:flex-row sm:items-center">
        <label htmlFor="url" className="sr-only">Video link</label>
        <input id="url" value={url} onChange={(e) => setUrl(e.target.value)} inputMode="url" autoComplete="off"
          placeholder={`Paste ${tabPlatform ? tabPlatform.label : "a video"} link here`}
          className="min-w-0 flex-1 rounded-2xl bg-transparent px-4 py-3 text-base outline-none placeholder:text-mute/70" />
        <div className="flex gap-2">
          <button type="button" onClick={pasteFromClipboard} className="rounded-2xl border-2 border-line px-4 py-3 text-sm font-semibold hover:border-ink">Paste</button>
          <button type="submit" disabled={!url.trim() || loading}
            className="flex-1 rounded-2xl bg-cobalt px-6 py-3 font-bold text-white transition hover:brightness-110 disabled:opacity-50 sm:flex-none">
            {loading ? "Looking…" : "Get video"}
          </button>
        </div>
      </form>

      <div className="mt-3 min-h-6 text-sm" aria-live="polite">
        {error && <p className="font-medium text-red-600">{error}</p>}
        {!error && mismatch && <p className="text-mute">This looks like a {detected.name} link, not {tabPlatform.name}. It will still work.</p>}
        {!error && !mismatch && detected && <p className="text-mute">Detected: {detected.name}</p>}
      </div>

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div key="skeleton" exit={{ opacity: 0 }} className="mt-8 grid animate-pulse gap-5 rounded-3xl border-2 border-line bg-white p-5 sm:grid-cols-[220px_1fr]">
            <div className="aspect-video rounded-2xl bg-line sm:aspect-[3/4]" />
            <div className="space-y-3"><div className="h-4 w-24 rounded bg-line" /><div className="h-6 w-3/4 rounded bg-line" /><div className="h-10 w-1/2 rounded bg-line" /></div>
          </motion.div>
        )}
        {info && !loading && (
          <VideoCard key="card" info={info} quality={quality} setQuality={setQuality} onDownload={download} busy={busy} />
        )}
      </AnimatePresence>

      {total !== null && (
        <p className="mt-12 text-sm text-mute">{total.toLocaleString()} files saved through Clipdock so far.</p>
      )}
    </main>
  );
}
