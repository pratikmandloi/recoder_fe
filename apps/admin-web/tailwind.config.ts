import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mrpPrimary: "#1d4ed8",
        mrpSecondary: "#f8fafc",
        mrpAccent: "#6366f1",
        mrpNeutral: "#64748b",
        mrpBorder: "#e2e8f0",
        mrpBackground: "#f1f5f9",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
} satisfies Config;
