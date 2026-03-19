"use client";

import { useEffect, useState } from "react";
import { PageShell } from "../../components/PageShell";
import { apiFetch } from "../../lib/api";

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [selectedJob, setSelectedJob] = useState<string>("");
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    apiFetch("/jobs")
      .then((payload) => setJobs(payload.data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedJob) return;
    apiFetch(`/logs/${selectedJob}`)
      .then((payload) => setEvents(payload.data))
      .catch(console.error);
  }, [selectedJob]);

  return (
    <PageShell title="Recording jobs" subtitle="Inspect queue states, worker transitions, and job logs.">
      <div className="grid gap-6 lg:grid-cols-[1fr,420px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Jobs</h2>
          <div className="space-y-3">
            {jobs.map((job) => (
              <button
                key={job._id}
                type="button"
                onClick={() => setSelectedJob(job._id)}
                className="block w-full rounded-xl border border-slate-200 p-4 text-left hover:border-slate-400"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium">{job.meetingId?.title ?? "Meeting"}</div>
                    <div className="text-sm text-slate-500">{job.meetingId?.platform}</div>
                  </div>
                  <div className="text-sm text-slate-700">{job.status}</div>
                </div>
                <div className="mt-2 text-sm text-slate-500">
                  Scheduled: {new Date(job.scheduledAt).toLocaleString()}
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Job events</h2>
          {!selectedJob ? <p className="text-sm text-slate-500">Select a job to view its event stream.</p> : null}
          <div className="space-y-3">
            {events.map((event) => (
              <div key={event._id} className="rounded-xl border border-slate-200 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-medium">{event.eventType}</div>
                  <div className="text-xs text-slate-500">{new Date(event.createdAt).toLocaleString()}</div>
                </div>
                <p className="mt-2 text-sm text-slate-600">{event.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
