"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { API_URL } from "../../lib/env";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <form
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
        onSubmit={async (event) => {
          event.preventDefault();
          try {
            const response = await fetch(`${API_URL}/auth/login`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(form),
            });
            const payload = await response.json();
            if (!response.ok) throw new Error(payload.message || "Login failed");
            document.cookie = `mrp_token=${payload.data.token}; path=/; max-age=604800`;
            router.push("/");
          } catch (error) {
            setMessage(error instanceof Error ? error.message : "Login failed");
          }
        }}
      >
        <h1 className="text-2xl font-semibold">Admin login</h1>
        <p className="mt-2 text-sm text-slate-500">Use the seeded admin credentials from your env file.</p>
        <div className="mt-6 space-y-4">
          <input className="w-full rounded-xl border px-4 py-3" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="w-full rounded-xl border px-4 py-3" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
        <button className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-3 text-white">Login</button>
        {message ? <p className="mt-4 text-sm text-rose-600">{message}</p> : null}
      </form>
    </main>
  );
}
