"use client";

import { API_URL } from "./env";

export const getToken = () => {
  if (typeof document === "undefined") return "";
  return document.cookie
    .split("; ")
    .find((part) => part.startsWith("mrp_token="))
    ?.split("=")[1] ?? "";
};

export const apiFetch = async (path: string, options: RequestInit = {}) => {
  const token = getToken();
  const headers = new Headers(options.headers || {});
  headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(errorBody.message || "Request failed");
  }

  return response.json();
};
