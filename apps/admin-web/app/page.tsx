"use client";

import { useEffect, useState } from "react";
import { PageShell } from "../components/PageShell";
import { SummaryCards } from "../components/SummaryCards";
import { getDashboardSummary } from "../lib/api";
import { DashboardSummary } from "@mrp/shared-types";

const emptySummary: DashboardSummary = {
  totalMeetings: 0,
  scheduledJobs: 0,
  liveJobs: 0,
  completedRecordings: 0,
  failedJobs: 0,
};

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary>(emptySummary);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const payload = await getDashboardSummary();
        setSummary(payload.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSummary();
  }, []);

  return (
    <PageShell
      title="Meeting Recorder Dashboard"
      subtitle="Track meeting jobs, workers, recordings, and failures across supported browser-based platforms."
    >
      <SummaryCards summary={summary} />
    </PageShell>
  );
}
