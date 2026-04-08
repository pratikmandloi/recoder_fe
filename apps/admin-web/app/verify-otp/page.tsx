"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FullScreenLoader } from "../../components/common/CommonLoader";

export default function VerifyOtpPage() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(120); // 2 minutes (120 seconds)
  const router = useRouter();

  // Handle countdown timer
  useEffect(() => {
    if (timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown);
    }
  }, [timer]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  const handleVerify = () => {
    setError("");

    if (!otp.trim()) {
      return setError("Please enter the OTP.");
    }
    if (otp.length < 6) {
      return setError("OTP must be 6 digits.");
    }

    setLoading(true);
    // Mimic Validation API call
    setTimeout(() => {
      setLoading(false);
      // Simulate Successful Verification
      router.push("/login?reset=success");
    }, 1500);
  };

  const handleResendOtp = () => {
    if (timer > 0) return; // Prevent double trigger
    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setTimer(120); // Reset timer back to 2 minutes
      setOtp(""); // Clear input box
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
              Verify Your Email
            </h1>
            <p className="mt-1 text-[16px] font-[500] text-[#2d3a49]">
              Authentication Check
            </p>
            {error && (
              <div className="mt-4 rounded-[6px] bg-red-50 p-3 text-[14px] font-[600] text-red-600 border border-red-100">
                {error}
              </div>
            )}
          </div>

          <div className="mt-12 max-w-[430px]">
            <p className="text-[16px] leading-[1.55] font-[500] text-[#3c4958]">
              We have sent a 6-digit OTP code to your registered email address.
              Please enter it below.
            </p>

            <div className="mt-5">
              <label className="mb-2 block text-[14px] font-[600] text-[#6b7d93]">
                Enter OTP <span className="text-[#cc1f1f]">*</span>
              </label>

              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} // only allow numbers
                placeholder="000000"
                className="h-[46px] w-full rounded-[6px] border-0 border-b-2 border-b-[#3b5168] bg-[#f1f2f4] px-4 text-[20px] font-[700] tracking-[0.2em] text-[#4d6178] outline-none placeholder:text-[#cbd4df]"
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-[14px] font-[600]">
              <span className="text-[#6b7d93]">
                Time remaining:{" "}
                <span className="text-[#0a6ed1] font-[700]">
                  {formatTime(timer)}
                </span>
              </span>
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={timer > 0}
                className={`transition ${
                  timer === 0
                    ? "text-[#0a6ed1] hover:underline cursor-pointer"
                    : "text-[#a8b8ca] cursor-not-allowed"
                }`}
              >
                Resend OTP
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between gap-4 bg-[#f1f2f3] px-8 py-5 sm:px-10">
          <div>
            <p className="mb-2 text-[15px] font-[500] text-[#2f3f52]">
              Change email address?
            </p>

            <Link
              href="/forgotPassword"
              className="inline-flex h-[32px] items-center justify-center rounded-[8px] border border-[#b8c4d1] bg-white px-4 text-[15px] font-[700] text-[#0a6ed1] shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition hover:bg-[#f8fbff]"
            >
              Go Back
            </Link>
          </div>

          <button
            type="button"
            onClick={handleVerify}
            disabled={loading || otp.length < 6}
            className="inline-flex h-[40px] items-center justify-center rounded-[8px] bg-[#0a6ed1] px-5 text-[16px] font-[700] text-white shadow-[0_1px_4px_rgba(10,110,209,0.35)] transition hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Verifying..." : "Verify"}
          </button>
        </div>
      </section>
      <FullScreenLoader isOpen={loading} text="Processing your request..." />
    </main>
  );
}
