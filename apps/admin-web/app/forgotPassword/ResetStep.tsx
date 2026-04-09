"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { resetPassword } from "../../lib/api";
import { Icon as UI5Icon } from "@ui5/webcomponents-react";
import "@ui5/webcomponents-icons/dist/show.js";
import "@ui5/webcomponents-icons/dist/hide.js";

interface ResetStepProps {
  email: string;
  onBack: () => void;
  setLoading: (loading: boolean) => void;
}

export const ResetStep = ({ email, onBack, setLoading }: ResetStepProps) => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleFinalReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return setError("Please enter your new password.");
    if (password.length < 8)
      return setError("Password must be at least 8 characters long.");
    if (!/(?=.*[A-Z])/.test(password))
      return setError("Password must contain at least one uppercase letter.");
    if (!/(?=.*[a-z])/.test(password))
      return setError("Password must contain at least one lowercase letter.");
    if (!/(?=.*\d)/.test(password))
      return setError("Password must contain at least one number.");
    if (!/(?=.*[!@#$%^&*])/.test(password))
      return setError(
        "Password must contain at least one special character (!@#$%^&*).",
      );
    if (password !== confirmPassword)
      return setError("Passwords do not match. Please try again.");

    setError("");
    setLoading(true);
    try {
      await resetPassword({ email, newPassword: password, confirmPassword });
      router.push("/login?reset=success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reset failed");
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
            Create New Password
          </h1>
          <p className="mt-1 text-[16px] font-[500] text-[#2d3a49]">
            Creating new password for{" "}
            <span className="text-[#0a6ed1] font-[700]">{email}</span>
          </p>
          {error && (
            <div className="mt-4 rounded-[6px] bg-red-50 p-3 text-[14px] font-[600] text-red-600 border border-red-100">
              {error}
            </div>
          )}
        </div>

        <div className="mt-12 space-y-8">
          <div>
            <label className="mb-2 block text-[14px] font-[600] text-[#6b7d93]">
              New Password <span className="text-[#cc1f1f]">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="h-[46px] w-full rounded-[6px] border-0 border-b-2 border-b-[#3b5168] bg-[#f1f2f4] px-4 pr-12 text-[16px] font-[600] text-[#4d6178] outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#73859a] flex items-center justify-center"
              >
                <UI5Icon name={showPassword ? "hide" : "show"} />
              </button>
            </div>
          </div>
          <div>
            <label className="mb-2 block text-[14px] font-[600] text-[#6b7d93]">
              Confirm Password <span className="text-[#cc1f1f]">*</span>
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="h-[46px] w-full rounded-[6px] border-0 border-b-2 border-b-[#3b5168] bg-[#f1f2f4] px-4 pr-12 text-[16px] font-[600] text-[#4d6178] outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#73859a] flex items-center justify-center"
              >
                <UI5Icon name={showConfirmPassword ? "hide" : "show"} />
              </button>
            </div>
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
          onClick={handleFinalReset as any}
          disabled={!password || !confirmPassword}
          className="inline-flex h-[40px] w-full sm:w-auto items-center justify-center rounded-[8px] bg-[#0a6ed1] px-5 text-[16px] font-[700] text-white shadow-[0_1px_4px_rgba(10,110,209,0.35)] transition hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          Reset Password
        </button>
      </div>
    </>
  );
};
