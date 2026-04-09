"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FullScreenLoader } from "../../components/common/CommonLoader";
import { requestPasswordReset } from "../../lib/api";
import { OtpStep } from "./OtpStep";
import { ResetStep } from "./ResetStep";

type ResetStepType = "EMAIL" | "OTP" | "RESET";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<ResetStepType>("EMAIL");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRequestReset = async () => {
    if (!email.trim()) return setError("Please enter your email or username.");
    if (email.includes("@") && !/\S+@\S+\.\S+/.test(email))
      return setError("Please enter a valid email address.");

    setError("");
    setLoading(true);
    try {
      await requestPasswordReset({ email });
      setStep("OTP");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#eef1f4] flex items-center justify-center p-6">
      <section className="w-full max-w-[560px] min-h-[700px] overflow-hidden rounded-[22px] border border-black/5 bg-[#f8f8f8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col justify-between">
        {step === "EMAIL" && (
          <>
            <div className="px-8 pt-8 pb-8 sm:px-10">
              <div className="inline-flex h-[28px] items-center justify-center bg-primary px-3 text-[14px] font-[700] leading-none text-white">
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

            <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 bg-[#f1f2f3] px-8 py-5 sm:px-10">
              <div className="w-full sm:w-auto text-center sm:text-left">
                <p className="mb-2 text-[15px] font-[500] text-[#2f3f52]">
                  Remember your password?
                </p>
                <Link
                  href="/login"
                  className="inline-flex h-[32px] w-full sm:w-auto items-center justify-center rounded-[8px] border border-[#b8c4d1] bg-white px-4 text-[15px] font-[700] text-[#0a6ed1] shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition hover:bg-[#f8fbff]"
                >
                  Return to Sign In
                </Link>
              </div>
              <button
                type="button"
                onClick={handleRequestReset}
                disabled={loading || !email}
                className="inline-flex h-[40px] w-full sm:w-auto items-center justify-center rounded-[8px] bg-[#0a6ed1] px-5 text-[16px] font-[700] text-white shadow-[0_1px_4px_rgba(10,110,209,0.35)] transition hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            </div>
          </>
        )}

        {step === "OTP" && (
          <OtpStep
            email={email}
            onVerified={() => setStep("RESET")}
            onBack={() => setStep("EMAIL")}
            setLoading={setLoading}
          />
        )}

        {step === "RESET" && (
          <ResetStep
            email={email}
            onBack={() => setStep("OTP")}
            setLoading={setLoading}
          />
        )}
      </section>
      <FullScreenLoader isOpen={loading} text="Processing your request..." />
    </main>
  );
}
