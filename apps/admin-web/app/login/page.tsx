"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CheckBox } from "@ui5/webcomponents-react/CheckBox";
import { useRouter } from "next/navigation";
import { loginUser } from "../../lib/api";
import { FullScreenLoader } from "../../components/common/CommonLoader";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedEmail = localStorage.getItem("mrp_saved_email");
    if (savedEmail) {
      setEmail(savedEmail);
      setKeepSignedIn(true);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      return setError("Please enter your email or username.");
    }
    if (email.includes("@") && !/\S+@\S+\.\S+/.test(email)) {
      return setError("Please enter a valid email address.");
    }
    if (!password.trim()) {
      return setError("Please enter your password.");
    }
    if (password.length < 8) {
      return setError("Password must be at least 8 characters long.");
    }
    if (!/(?=.*[A-Z])/.test(password)) {
      return setError("Password must contain at least one uppercase letter.");
    }
    if (!/(?=.*[a-z])/.test(password)) {
      return setError("Password must contain at least one lowercase letter.");
    }
    if (!/(?=.*\d)/.test(password)) {
      return setError("Password must contain at least one number.");
    }
    if (!/(?=.*[!@#$%^&*])/.test(password)) {
      return setError(
        "Password must contain at least one special character (!@#$%^&*).",
      );
    }

    setLoading(true);

    try {
      if (keepSignedIn) {
        localStorage.setItem("mrp_saved_email", email);
      } else {
        localStorage.removeItem("mrp_saved_email");
      }

      const response = await loginUser({ email, password });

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
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="h-[46px] w-full rounded-[6px] border-0 border-b-2 border-b-[#3b5168] bg-[#f1f2f4] px-4 pr-12 text-[16px] font-[600] text-[#4d6178] placeholder:text-[#6f8297] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#73859a] hover:text-[#3b5168] transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    {showPassword ? (
                      <>
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                        <line x1="2" x2="22" y1="2" y2="22" />
                      </>
                    ) : (
                      <>
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
              <CheckBox
                text="Keep me signed in"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
                className="w-full sm:w-auto"
              />
              <Link
                href="/forgotPassword"
                className="text-[15px] font-[700] text-[#0a6ed1] w-full sm:w-auto text-center sm:text-right"
              >
                Forgot password?
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center sm:justify-end bg-[#f1f2f3] px-8 py-5">
          <button
            type="submit"
            disabled={loading || !email.trim() || !password.trim()}
            className="h-[40px] w-full sm:w-auto rounded-[8px] bg-[#0a6ed1] px-5 text-[16px] font-[700] text-white shadow-[0_1px_4px_rgba(10,110,209,0.35)] transition hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Continue"}
          </button>
        </div>
      </form>
      <FullScreenLoader isOpen={loading} text="Signing in to your account..." />
    </main>
  );
}
