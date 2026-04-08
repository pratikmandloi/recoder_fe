"use client";

import { useState } from "react";
import Link from "next/link";
import { FullScreenLoader } from "../../components/common/CommonLoader";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleContinue = () => {
    setError("");

    if (!email.trim()) {
      return setError("Please enter your email or username.");
    }
    if (email.includes("@") && !/\S+@\S+\.\S+/.test(email)) {
      return setError("Please enter a valid email address.");
    }

    setLoading(true);
    // Mimic API call
    setTimeout(() => {
      setLoading(false);
      // Navigate to OTP page
      router.push("/verify-otp");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#eef1f4] flex items-center justify-center p-6">
      <section className="w-full max-w-[560px] min-h-[700px] overflow-hidden rounded-[22px] border border-black/5 bg-[#f8f8f8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col justify-between">
        <div className="px-8 pt-8 pb-8 sm:px-10">
          <div className="inline-flex h-[26px] items-center justify-center bg-primary px-3 text-[14px] font-[700] leading-none text-white">
            LOGO
          </div>

          <div className="mt-7">
            <h1 className="text-[28px] leading-[1.05] font-[800] tracking-[-0.02em] text-[#1f2f41]">
              Forgot My Password
            </h1>
            <p className="mt-1 text-[16px] font-[500] text-[#2d3a49]">
              User Profile
            </p>
            {error && (
              <div className="mt-4 rounded-[6px] bg-red-50 p-3 text-[14px] font-[600] text-red-600 border border-red-100">
                {error}
              </div>
            )}
          </div>

          <div className="mt-12 max-w-[430px]">
            <p className="text-[16px] leading-[1.55] font-[500] text-[#3c4958]">
              To reset your password, enter your email address and choose
              Continue.
            </p>

            <div className="mt-5">
              <label className="mb-2 block text-[14px] font-[600] text-[#6b7d93]">
                Email or User Name <span className="text-[#cc1f1f]">*</span>
              </label>

              <input
                type="text"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[32px] w-full rounded-[6px] border-0 border-b-2 border-b-[#3b5168] bg-[#f1f2f4] px-3 text-[15px] font-[600] text-[#4d6178] outline-none placeholder:text-[#6f8297]"
              />
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between gap-4 bg-[#f1f2f3] px-8 py-5 sm:px-10">
          <div>
            <p className="mb-2 text-[15px] font-[500] text-[#2f3f52]">
              Get access another way?
            </p>

            <Link
              href="/login"
              className="inline-flex h-[32px] items-center justify-center rounded-[8px] border border-[#b8c4d1] bg-white px-4 text-[15px] font-[700] text-[#0a6ed1] shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition hover:bg-[#f8fbff]"
            >
              Return to Sign In
            </Link>
          </div>

          <button
            type="button"
            onClick={handleContinue}
            disabled={loading || !email.trim()}
            className="inline-flex h-[40px] items-center justify-center rounded-[8px] bg-[#0a6ed1] px-5 text-[16px] font-[700] text-white shadow-[0_1px_4px_rgba(10,110,209,0.35)] transition hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Please wait..." : "Continue"}
          </button>
        </div>
      </section>
      <FullScreenLoader
        isOpen={loading}
        text="Sending password reset link..."
      />
    </main>
  );
}
