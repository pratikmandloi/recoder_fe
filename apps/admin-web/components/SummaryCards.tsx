import { DashboardSummary } from "@mrp/shared-types";

export const SummaryCards = ({ summary }: { summary: DashboardSummary }) => {
  const cards = [
    { label: "Total Meetings", value: summary.totalMeetings },
    { label: "Scheduled Jobs", value: summary.scheduledJobs },
    { label: "Live Jobs", value: summary.liveJobs },
    { label: "Completed Recordings", value: summary.completedRecordings },
    { label: "Failed Jobs", value: summary.failedJobs },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-5">
      {cards.map((card) => (
        <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">{card.label}</div>
          <div className="mt-2 text-3xl font-semibold">{card.value}</div>
        </div>
      ))}
    </div>
  );
};
