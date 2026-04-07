"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckBox } from "@ui5/webcomponents-react/CheckBox";
import { useRouter } from "next/navigation";
import { apiFetch } from "../../lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      const token = response.data.token;
      // Set cookie (valid for 7 days if keepSignedIn is true, or session otherwise)
      const expires = keepSignedIn
        ? `; expires=${new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000,
          ).toUTCString()}`
        : "";
      document.cookie = `mrp_token=${token}; path=/${expires}`;

      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#eef1f4] flex items-center justify-center p-6">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-[540px] min-h-[700px] overflow-hidden rounded-[22px] border border-black/5 bg-[#f8f8f8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col justify-between"
      >
        <div className="px-10 pt-8 pb-8">
          <div className="inline-flex h-[28px] items-center justify-center bg-primary px-3 text-white text-[14px] font-[700] leading-none">
            LOGO
          </div>

          <div className="mt-8">
            <h1 className="text-[28px] leading-[1.05] font-[800] tracking-[-0.02em] text-[#1e293b]">
              Sign In
            </h1>
            <p className="mt-1 text-[16px] font-[500] text-[#263648]">
              User Profile
            </p>
            {error && (
              <div className="mt-4 rounded-[6px] bg-red-50 p-3 text-[14px] font-[600] text-red-600 border border-red-100">
                {error}
              </div>
            )}
          </div>

          <div className="mt-24 space-y-6">
            <div>
              <label className="mb-2 block text-[14px] font-[600] text-[#6b7d93]">
                Email or User Name
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email or User Name"
                className="h-[46px] w-full rounded-[6px] border-0 border-b-2 border-b-[#3b5168] bg-[#f1f2f4] px-4 text-[16px] font-[600] text-[#4d6178] placeholder:text-[#6f8297] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-[14px] font-[600] text-[#6b7d93]">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="h-[46px] w-full rounded-[6px] border-0 border-b-2 border-b-[#3b5168] bg-[#f1f2f4] px-4 pr-12 text-[16px] font-[600] text-[#4d6178] placeholder:text-[#6f8297] focus:outline-none"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#73859a]"
                  aria-label="Show password"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-5 w-5"
                  >
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <CheckBox
                text="Keep me signed in"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
              />
              <Link
                href="/forgotPassword"
                className="text-[15px] font-[700] text-[#0a6ed1]"
              >
                Forgot password?
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end bg-[#f1f2f3] px-8 py-5">
          <button
            type="submit"
            disabled={loading}
            className="h-[40px] rounded-[8px] bg-[#0a6ed1] px-5 text-[16px] font-[700] text-white shadow-[0_1px_4px_rgba(10,110,209,0.35)] transition hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Continue"}
          </button>
        </div>
      </form>
    </main>
  );
}
