"use client";

import { useEffect, useState } from "react";
import { PageShell } from "../../components/PageShell";
import { apiFetch } from "../../lib/api";
import { formatBytes } from "@mrp/shared-utils";

export default function RecordingsPage() {
  const [recordings, setRecordings] = useState<any[]>([]);

  useEffect(() => {
    apiFetch("/recordings")
      .then((payload) => setRecordings(payload.data))
      .catch(console.error);
  }, []);

  return (
    <PageShell title="Recordings" subtitle="Completed artifacts stored through the S3-compatible storage layer.">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-3">
          {recordings.map((recording) => (
            <div key={recording._id} className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-medium">{recording.meetingId?.title ?? "Recording artifact"}</div>
                  <div className="text-sm text-slate-500">{recording.storageKey}</div>
                </div>
                <a
                  href={recording.publicOrSignedUrl}
                  target="_blank"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  Open
                </a>
              </div>
              <div className="mt-2 text-sm text-slate-600">
                Size: {formatBytes(recording.fileSize)} • Duration: {recording.duration}s
              </div>
            </div>
          ))}
          {recordings.length === 0 ? <p className="text-sm text-slate-500">No recordings yet.</p> : null}
        </div>
      </div>
    </PageShell>
  );
}
