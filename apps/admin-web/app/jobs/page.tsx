"use client";

import { useEffect, useState } from "react";
import { PageShell } from "../../components/PageShell";
import { getJobs, getJobLogs } from "../../lib/api";
import CommonTable, {
  CommonTableColumn,
} from "../../components/common/CommonTable";
import { CommonModal } from "../../components/common/CommonModal";

interface Job {
  _id: string;
  status: string;
  scheduledAt: string;
  meetingId: {
    _id: string;
    title: string;
    platform: string;
  };
}

const MOCK_JOBS: Job[] = [
  {
    _id: "J-001",
    status: "completed",
    scheduledAt: "2024-04-01T10:00:00Z",
    meetingId: { _id: "M-001", title: "Quarterly Review", platform: "zoom" },
  },
  {
    _id: "J-002",
    status: "failed",
    scheduledAt: "2024-04-02T11:00:00Z",
    meetingId: { _id: "M-002", title: "Team Sync", platform: "google_meet" },
  },
  {
    _id: "J-003",
    status: "recording",
    scheduledAt: "2024-04-07T15:30:00Z",
    meetingId: { _id: "M-003", title: "Board Meeting", platform: "zoom" },
  },
  {
    _id: "J-004",
    status: "queued",
    scheduledAt: "2024-04-08T09:00:00Z",
    meetingId: { _id: "M-004", title: "Project Kickoff", platform: "teams" },
  },
  {
    _id: "J-005",
    status: "completed",
    scheduledAt: "2024-04-05T14:00:00Z",
    meetingId: { _id: "M-005", title: "Design Review", platform: "zoom" },
  },
  {
    _id: "J-006",
    status: "queued",
    scheduledAt: "2024-04-09T10:00:00Z",
    meetingId: { _id: "M-006", title: "Weekly Sync", platform: "google_meet" },
  },
  {
    _id: "J-007",
    status: "completed",
    scheduledAt: "2024-04-03T16:00:00Z",
    meetingId: { _id: "M-007", title: "Sales Update", platform: "teams" },
  },
  {
    _id: "J-008",
    status: "failed",
    scheduledAt: "2024-04-04T13:00:00Z",
    meetingId: { _id: "M-008", title: "Tech Talk", platform: "zoom" },
  },
  {
    _id: "J-009",
    status: "recording",
    scheduledAt: "2024-04-07T16:00:00Z",
    meetingId: { _id: "M-009", title: "Live Event", platform: "teams" },
  },
  {
    _id: "J-010",
    status: "queued",
    scheduledAt: "2024-04-08T11:30:00Z",
    meetingId: {
      _id: "M-010",
      title: "Strategy Session",
      platform: "zoom",
    },
  },
];

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [selectedJob, setSelectedJob] = useState<string>("");
  const [events, setEvents] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<string>("scheduledAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [isLogsModalOpen, setIsLogsModalOpen] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const payload = await getJobs();
        if (payload.data && payload.data.length > 0) {
          setJobs((prev) => [...payload.data, ...prev.slice(0, 5)]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  useEffect(() => {
    if (!selectedJob) return;
    const fetchLogs = async () => {
      try {
        const payload = await getJobLogs(selectedJob);
        setEvents(payload.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLogs();
  }, [selectedJob]);

  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [page, search, sortKey, sortOrder]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
    setPage(1);
  };

  const columns: CommonTableColumn<Job>[] = [
    {
      key: "meeting",
      title: "Meeting",
      width: "35%",
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-medium text-[#1f2d3d]">
            {row.meetingId?.title ?? "Untitled Meeting"}
          </span>
          <span className="text-[11px] uppercase tracking-wider text-slate-400">
            {row.meetingId?.platform}
          </span>
        </div>
      ),
    },
    {
      key: "status",
      title: "Status",
      width: "15%",
      sortable: true,
      render: (row) => (
        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-[700] uppercase tracking-wider ${
            row.status === "completed"
              ? "bg-[#e8f5e9] text-[#2e7d32]"
              : row.status === "failed"
                ? "bg-[#ffebee] text-[#c62828]"
                : row.status === "recording"
                  ? "bg-[#e3f2fd] text-[#1565c0]"
                  : "bg-[#f1f5f9] text-[#475569]"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: "scheduledAt",
      title: "Scheduled",
      width: "25%",
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span className="text-[13px]">
            {new Date(row.scheduledAt).toLocaleDateString()}
          </span>
          <span className="text-[11px] text-slate-400">
            {new Date(row.scheduledAt).toLocaleTimeString()}
          </span>
        </div>
      ),
    },
    // {
    //   key: "actions",
    //   title: "Actions",
    //   align: "center",
    //   render: (row) => (
    //     <div className="flex items-center justify-center gap-1">
    //       <button
    //         onClick={() => {
    //           setSelectedJob(row._id);
    //           setIsLogsModalOpen(true);
    //         }}
    //         className={`flex h-[32px] w-[32px] items-center justify-center rounded-full transition ${
    //           selectedJob === row._id && isLogsModalOpen
    //             ? "bg-[#0a6ed1] text-white"
    //             : "text-slate-500 hover:bg-[#f1f5f9] hover:text-[#0a6ed1]"
    //         }`}
    //         title="View Logs"
    //       >
    //         <LogsIcon />
    //       </button>
    //       <button
    //         onClick={() => console.log("Retry:", row._id)}
    //         className="flex h-[32px] w-[32px] items-center justify-center rounded-full text-slate-500 transition hover:bg-[#f1f5f9] hover:text-[#2e7d32]"
    //         title="Retry"
    //         disabled={row.status !== "failed"}
    //       >
    //         <RetryIcon />
    //       </button>
    //     </div>
    //   ),
    // },
  ];

  const processedData = jobs
    .filter(
      (j) =>
        j.meetingId?.title?.toLowerCase().includes(search.toLowerCase()) ||
        j._id.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      let aValue: any = a[sortKey as keyof Job];
      let bValue: any = b[sortKey as keyof Job];

      if (sortKey === "meeting") {
        aValue = a.meetingId?.title ?? "";
        bValue = b.meetingId?.title ?? "";
      }

      if (aValue === undefined || bValue === undefined) return 0;
      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  const paginatedData = processedData.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  return (
    <PageShell
      title="Recording jobs"
      subtitle="Inspect queue states, worker transitions, and job logs."
    >
      <div className="flex flex-col gap-4">
        <CommonTable
          title="Jobs"
          count={processedData.length}
          columns={columns}
          data={paginatedData}
          rowKey={(row) => row._id}
          searchValue={search}
          onSearchChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          searchPlaceholder="Search jobs..."
          sortKey={sortKey}
          sortOrder={sortOrder}
          onSort={handleSort}
          maxHeight="calc(100vh - 280px)"
          minTableWidth={1000}
          loading={loading}
          page={page}
          pageSize={pageSize}
          totalCount={processedData.length}
          onPageChange={setPage}
        />
      </div>

      <CommonModal
        isOpen={isLogsModalOpen}
        onClose={() => setIsLogsModalOpen(false)}
        title={`Job Logs: ${selectedJob}`}
      >
        <div className="flex flex-col gap-3 overflow-hidden">
          <div className="flex-1 space-y-3 overflow-auto max-h-[60vh] pr-2">
            {events.length === 0 ? (
              <div className="flex items-center justify-center py-12 text-center">
                <p className="text-sm text-slate-500 italic">
                  Loading logs or no events found for this job...
                </p>
              </div>
            ) : (
              events.map((event) => (
                <div
                  key={event._id}
                  className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition hover:border-slate-200"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-bold text-[12px] uppercase tracking-wider text-slate-700">
                      {event.eventType}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {new Date(event.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
                    {event.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </CommonModal>
    </PageShell>
  );
}

function LogsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M4 6h16M4 12h10M4 18h16" />
    </svg>
  );
}

function RetryIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M1 4v6h6" />
      <path d="M3.51 15a9 9 0 102.13-9.36L1 10" />
    </svg>
  );
}
