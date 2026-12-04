"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { api } from "@/lib/api";
import { useAuth } from "@/components/AuthProvider";

export default function History() {
  const { token, user, ready } = useAuth();
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready) return;
    api("/history", { token }).then(setItems).catch((e) => setError(e.message));
  }, [ready, token]);

  async function remove(id) {
    await api(`/history/${id}`, { method: "DELETE", token }).catch(() => {});
    setItems((list) => list.filter((i) => i._id !== id));
  }
  async function clearAll() {
    await api("/history", { method: "DELETE", token }).catch(() => {});
    setItems([]);
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Your downloads</h1>
        {items?.length > 0 && <button onClick={clearAll} className="text-sm font-semibold text-red-600 underline underline-offset-4">Clear all</button>}
      </div>
      {!user && <p className="mt-3 text-mute">You're not logged in, so this list is tied to this browser. <Link href="/login" className="font-semibold text-cobalt underline underline-offset-4">Log in</Link> to keep it on every device.</p>}
      {error && <p className="mt-4 text-red-600">{error}</p>}
      {items && items.length === 0 && (
        <div className="mt-10 rounded-3xl border-2 border-dashed border-line p-10 text-center">
          <p className="font-display text-xl font-bold">Nothing here yet</p>
          <p className="mt-1 text-mute">Download a video and it will show up in this list.</p>
          <Link href="/" className="mt-5 inline-block rounded-xl bg-sun px-5 py-3 font-bold">Download a video</Link>
        </div>
      )}
      <ul className="mt-8 grid gap-3">
        <AnimatePresence>
          {items?.map((i) => (
            <motion.li key={i._id} layout exit={{ opacity: 0, x: -30 }} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-3">
              {i.thumbnail ? <img src={i.thumbnail} alt="" referrerPolicy="no-referrer" className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-20 sm:w-28" /> : <div className="h-16 w-16 shrink-0 rounded-xl bg-line sm:h-20 sm:w-28" />}
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 font-semibold">{i.title || i.url}</p>
                <p className="text-sm text-mute">{i.platform} · {i.format === "audio" ? "MP3" : `MP4 ${i.quality === "best" ? "" : i.quality + "p"}`} · {new Date(i.createdAt).toLocaleDateString()}</p>
                <a href={i.url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-cobalt underline underline-offset-4">Open original</a>
              </div>
              <button onClick={() => remove(i._id)} aria-label="Delete from history" className="rounded-lg px-3 py-2 text-sm font-semibold text-mute hover:bg-paper hover:text-red-600">Delete</button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </main>
  );
}
