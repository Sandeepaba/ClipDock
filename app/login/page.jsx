"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

export default function Login() {
  const { login, register } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      if (mode === "login") await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
      router.push("/history");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const field = "w-full rounded-xl border-2 border-line bg-white px-4 py-3 outline-none focus:border-cobalt";
  return (
    <main className="mx-auto max-w-md px-5 py-14">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">{mode === "login" ? "Log in" : "Create account"}</h1>
      <p className="mt-2 text-mute">An account keeps your download history on every device.</p>
      <form onSubmit={submit} className="mt-8 grid gap-4">
        {mode === "register" && (
          <label className="grid gap-1 text-sm font-semibold">Name<input className={field} value={form.name} onChange={set("name")} required autoComplete="name" /></label>
        )}
        <label className="grid gap-1 text-sm font-semibold">Email<input type="email" className={field} value={form.email} onChange={set("email")} required autoComplete="email" /></label>
        <label className="grid gap-1 text-sm font-semibold">Password<input type="password" minLength={6} className={field} value={form.password} onChange={set("password")} required autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>
        {error && <p className="text-sm font-medium text-red-600">{error}</p>}
        <button disabled={busy} className="rounded-xl bg-cobalt px-5 py-3 font-bold text-white disabled:opacity-60">
          {busy ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
        </button>
      </form>
      <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }} className="mt-5 text-sm font-semibold text-cobalt underline underline-offset-4">
        {mode === "login" ? "New here? Create an account" : "Already have an account? Log in"}
      </button>
    </main>
  );
}
