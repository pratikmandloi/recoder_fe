import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meeting Recorder Platform",
  description: "Admin dashboard for browser-based meeting recording workers",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
