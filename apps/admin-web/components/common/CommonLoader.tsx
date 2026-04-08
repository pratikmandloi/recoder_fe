"use client";

import { BusyIndicator } from "@ui5/webcomponents-react";

type FullScreenLoaderProps = {
  text?: string;
  isOpen: boolean;
};

export function FullScreenLoader({
  text = "Loading...",
  isOpen,
}: FullScreenLoaderProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
      <div className="flex min-w-[280px] flex-col items-center justify-center rounded-xl bg-white p-8 shadow-2xl border border-gray-200">
        {text && (
          <span className="mb-6 text-[15px] font-[500] text-[#111827]">
            {text}
          </span>
        )}

        <style
          dangerouslySetInnerHTML={{
            __html: `
          @keyframes ui5-dot-pulse {
            0%, 80%, 100% { transform: scale(0.6); opacity: 0.6; }
            40% { transform: scale(1); opacity: 1; }
          }
        `,
          }}
        />
        <div className="flex justify-center items-center gap-[6px] h-8">
          <div
            className="w-2.5 h-2.5 bg-[#0a6ed1] rounded-full"
            style={{
              animation: "ui5-dot-pulse 1.2s infinite ease-in-out both",
            }}
          ></div>
          <div
            className="w-2.5 h-2.5 bg-[#0a6ed1] rounded-full"
            style={{
              animation: "ui5-dot-pulse 1.2s infinite ease-in-out both",
              animationDelay: "0.2s",
            }}
          ></div>
          <div
            className="w-2.5 h-2.5 bg-[#0a6ed1] rounded-full"
            style={{
              animation: "ui5-dot-pulse 1.2s infinite ease-in-out both",
              animationDelay: "0.4s",
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}

type BoxLoaderProps = {
  text?: string;
};

export function BoxLoader({ text }: BoxLoaderProps) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-md bg-white p-10 opacity-80">
      <div className="flex justify-center items-center gap-[6px] h-8">
        <div
          className="w-2.5 h-2.5 bg-[#0a6ed1] rounded-full"
          style={{ animation: "ui5-dot-pulse 1.2s infinite ease-in-out both" }}
        ></div>
        <div
          className="w-2.5 h-2.5 bg-[#0a6ed1] rounded-full"
          style={{
            animation: "ui5-dot-pulse 1.2s infinite ease-in-out both",
            animationDelay: "0.2s",
          }}
        ></div>
        <div
          className="w-2.5 h-2.5 bg-[#0a6ed1] rounded-full"
          style={{
            animation: "ui5-dot-pulse 1.2s infinite ease-in-out both",
            animationDelay: "0.4s",
          }}
        ></div>
      </div>
      {text && (
        <span className="mt-4 text-sm text-[#004b9b] font-medium">{text}</span>
      )}
    </div>
  );
}
