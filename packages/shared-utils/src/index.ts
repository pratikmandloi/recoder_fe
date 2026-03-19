export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const toIsoDate = (value: Date | string) =>
  typeof value === "string" ? new Date(value).toISOString() : value.toISOString();

export const truncate = (value: string, max = 80) =>
  value.length > max ? `${value.slice(0, max)}...` : value;

export const formatBytes = (bytes: number) => {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  let index = 0;
  let value = bytes;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }
  return `${value.toFixed(value >= 10 || index === 0 ? 0 : 1)} ${units[index]}`;
};

export const createWorkerName = (prefix = "DOT Recorder") =>
  `${prefix} ${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
