"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";

export default function Stats() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/stats").then(setData).catch((e) => setError(e.message)); }, []);

  const max = data ? Math.max(1, ...data.byPlatform.map((p) => p.count)) : 1;
  const dailyMax = data ? Math.max(1, ...data.daily.map((d) => d.count)) : 1;

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Usage</h1>
      {error && <p className="mt-4 text-red-600">{error}</p>}
      {data && (
        <>
          <p className="mt-6 font-display text-7xl font-extrabold">{data.total.toLocaleString()}</p>
          <p className="text-mute">files downloaded in total</p>

          <h2 className="mt-12 font-display text-2xl font-bold">By platform</h2>
          {data.byPlatform.length === 0 && <p className="mt-2 text-mute">No downloads yet.</p>}
          <ul className="mt-4 grid gap-3">
            {data.byPlatform.map((p) => (
              <li key={p.platform} className="grid grid-cols-[90px_1fr_40px] items-center gap-3 text-sm sm:grid-cols-[120px_1fr_50px]">
                <span className="font-semibold">{p.platform}</span>
                <div className="h-4 overflow-hidden rounded-full bg-line">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${(p.count / max) * 100}%` }} transition={{ duration: 0.7 }} className="h-full rounded-full bg-cobalt" />
                </div>
                <span className="text-right text-mute">{p.count}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-bold">Last 7 days</h2>
          {data.daily.length === 0 && <p className="mt-2 text-mute">No downloads this week.</p>}
          <div className="mt-4 flex h-40 items-end gap-2">
            {data.daily.map((d) => (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                <motion.div initial={{ height: 0 }} animate={{ height: `${(d.count / dailyMax) * 100}%` }} className="w-full rounded-t-lg bg-sun" title={`${d.count}`} />
                <span className="text-xs text-mute">{d.date.slice(5)}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
