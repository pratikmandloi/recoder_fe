"use client";

import { useEffect, useState } from "react";
import { PageShell } from "../../components/PageShell";
import { MeetingForm } from "../../components/MeetingForm";
import { apiFetch } from "../../lib/api";

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<any[]>([]);

  useEffect(() => {
    apiFetch("/meetings")
      .then((payload) => setMeetings(payload.data))
      .catch(console.error);
  }, []);

  return (
    <PageShell title="Meetings" subtitle="Create meeting jobs and inspect scheduled recordings.">
      <div className="grid gap-6 lg:grid-cols-[420px,1fr]">
        <MeetingForm />
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Existing meetings</h2>
          <div className="space-y-3">
            {meetings.map((meeting) => (
              <div key={meeting._id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium">{meeting.title}</div>
                    <div className="text-sm text-slate-500">{meeting.platform}</div>
                  </div>
                  <div className="text-sm text-slate-600">{meeting.status}</div>
                </div>
                <div className="mt-2 text-sm text-slate-600">{new Date(meeting.scheduledStart).toLocaleString()}</div>
                <div className="mt-2 break-all text-xs text-slate-400">{meeting.joinUrl}</div>
                <div className="mt-2 text-xs text-slate-400">Client ID: {meeting.clientId?._id ?? meeting.clientId}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
