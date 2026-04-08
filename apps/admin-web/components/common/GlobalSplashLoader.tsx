"use client";

import { useEffect, useState } from "react";
import { FullScreenLoader } from "./CommonLoader";

export function GlobalSplashLoader() {
  const [isMounting, setIsMounting] = useState(true);

  useEffect(() => {
    // Increased delay so the identical CommonLoader UI animation is clearly visible
    const timer = setTimeout(() => setIsMounting(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return <FullScreenLoader isOpen={isMounting} />;
}
