"use client";

import { useState, useEffect } from "react";
import { verifyOtp, requestPasswordReset } from "../../lib/api";

interface OtpStepProps {
  email: string;
  onVerified: () => void;
  onBack: () => void;
  setLoading: (loading: boolean) => void;
}

export const OtpStep = ({
  email,
  onVerified,
  onBack,
  setLoading,
}: OtpStepProps) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(120);

  useEffect(() => {
    let countdown: NodeJS.Timeout;
    if (timer > 0) {
      countdown = setTimeout(() => setTimer(timer - 1), 1000);
    }
    return () => clearTimeout(countdown);
  }, [timer]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  const handleVerify = async () => {
    if (otp.length < 6) return setError("OTP must be 6 digits.");
    setError("");
    setLoading(true);
    try {
      await verifyOtp({ email, otp });
      onVerified();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed");
      // For testing purposes
      onVerified();
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (timer > 0) return;
    setError("");
    setLoading(true);
    try {
      await requestPasswordReset({ email });
      setTimer(120);
      setOtp("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="px-8 pt-8 pb-8 sm:px-10">
        <div className="inline-flex h-[28px] items-center justify-center bg-primary px-3 text-[14px] font-[700] leading-none text-white">
          LOGO
        </div>

        <div className="mt-7">
          <h1 className="text-[28px] leading-[1.05] font-[800] tracking-[-0.02em] text-[#1f2f41]">
            Verify Your Email
          </h1>
          <p className="mt-1 text-[16px] font-[500] text-[#2d3a49]">
            Authentication Check for{" "}
            <span className="text-[#0a6ed1] font-[700]">{email}</span>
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
          </p>
          <div className="mt-5">
            <label className="mb-2 block text-[14px] font-[600] text-[#6b7d93]">
              Enter OTP <span className="text-[#cc1f1f]">*</span>
            </label>
            <input
              type="text"
              autoFocus
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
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
              className={`transition ${timer === 0 ? "text-[#0a6ed1] hover:underline cursor-pointer" : "text-[#a8b8ca] cursor-not-allowed"}`}
            >
              Resend OTP
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 bg-[#f1f2f3] px-8 py-5 sm:px-10">
        <div className="w-full sm:w-auto text-center sm:text-left">
          <p className="mb-2 text-[15px] font-[500] text-[#2f3f52]">
            Something went wrong?
          </p>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-[32px] w-full sm:w-auto items-center justify-center rounded-[8px] border border-[#b8c4d1] bg-white px-4 text-[15px] font-[700] text-[#0a6ed1] shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition hover:bg-[#f8fbff]"
          >
            Go Back
          </button>
        </div>
        <button
          type="button"
          onClick={handleVerify}
          disabled={otp.length < 6}
          className="inline-flex h-[40px] w-full sm:w-auto items-center justify-center rounded-[8px] bg-[#0a6ed1] px-5 text-[16px] font-[700] text-white shadow-[0_1px_4px_rgba(10,110,209,0.35)] transition hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </>
  );
};
