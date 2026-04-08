import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@ui5/webcomponents-react/ThemeProvider";
import { GlobalSplashLoader } from "@/components/common/GlobalSplashLoader";

import { Outfit } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Meeting Recorder Platform",
  description: "Admin dashboard for browser-based meeting recording workers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <GlobalSplashLoader />
          <div className="flex min-h-screen flex-col">
            <div className="flex-1"> {children}</div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
