"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FullScreenLoader } from "../../components/common/CommonLoader";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Standard Enterprise Password Validation
    if (!password.trim()) {
      return setError("Please enter your new password.");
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

    if (password !== confirmPassword) {
      return setError("Passwords do not match. Please try again.");
    }

    setLoading(true);

    // Mimic Reset API call
    setTimeout(() => {
      setLoading(false);
      // Navigate straight to dashboard after successful reset
      router.push("/");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#eef1f4] flex items-center justify-center p-6">
      <form
        onSubmit={handleResetPassword}
        className="w-full max-w-[540px] min-h-[700px] overflow-hidden rounded-[22px] border border-black/5 bg-[#f8f8f8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col justify-between"
      >
        <div className="px-10 pt-8 pb-8">
          <div className="inline-flex h-[28px] items-center justify-center bg-primary px-3 text-white text-[14px] font-[700] leading-none">
            LOGO
          </div>

          <div className="mt-8">
            <h1 className="text-[28px] leading-[1.05] font-[800] tracking-[-0.02em] text-[#1e293b]">
              Create New Password
            </h1>
            <p className="mt-2 text-[15px] font-[500] text-[#4d6178]">
              Your new password must be uniquely different from your previous
              used passwords.
            </p>
            {error && (
              <div className="mt-4 rounded-[6px] bg-red-50 p-3 text-[14px] font-[600] text-red-600 border border-red-100">
                {error}
              </div>
            )}
          </div>

          <div className="mt-14 space-y-8">
            <div>
              <label className="mb-2 block text-[14px] font-[600] text-[#6b7d93]">
                New Password <span className="text-[#cc1f1f]">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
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
                  className="h-[46px] w-full rounded-[6px] border-0 border-b-2 border-b-[#3b5168] bg-[#f1f2f4] px-4 pr-12 text-[16px] font-[600] text-[#4d6178] placeholder:text-[#6f8297] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#73859a] hover:text-[#3b5168] transition-colors"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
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
                    {showConfirmPassword ? (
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
          </div>
        </div>

        <div className="flex items-center justify-between bg-[#f1f2f3] px-8 py-5">
          <div>
            <Link
              href="/login"
              className="inline-flex h-[32px] items-center justify-center rounded-[8px] border border-[#b8c4d1] bg-white px-4 text-[15px] font-[700] text-[#0a6ed1] shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition hover:bg-[#f8fbff]"
            >
              Cancel
            </Link>
          </div>
          <button
            type="submit"
            disabled={loading || !password.trim() || !confirmPassword.trim()}
            className="h-[40px] rounded-[8px] bg-[#0a6ed1] px-5 text-[16px] font-[700] text-white shadow-[0_1px_4px_rgba(10,110,209,0.35)] transition hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </div>
      </form>
      <FullScreenLoader
        isOpen={loading}
        text="Securing and saving your new password..."
      />
    </main>
  );
}
