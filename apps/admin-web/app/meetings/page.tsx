"use client";

import { useEffect, useState } from "react";
import { PageShell } from "../../components/PageShell";
import { MeetingForm } from "../../components/MeetingForm";
import { getMeetings } from "../../lib/api";
import CommonTable, {
  CommonTableColumn,
} from "../../components/common/CommonTable";
import { CommonModal } from "../../components/common/CommonModal";

interface Meeting {
  _id: string;
  title: string;
  platform: string;
  status: string;
  scheduledStart: string;
  scheduledEnd: string;
  joinUrl: string;
  clientId: string;
  botDisplayName?: string;
  notes?: string;
}

const MOCK_MEETINGS: Meeting[] = [
  {
    _id: "1",
    title: "Quarterly Review",
    platform: "zoom",
    status: "scheduled",
    scheduledStart: "2024-04-10T10:00:00Z",
    scheduledEnd: "2024-04-10T10:00:00Z",
    joinUrl: "https://zoom.us/j/123",
    clientId: "CLI-001",
    botDisplayName: "Recorder Bot Alpha",
    notes: "Reviewing Q1 performance and Q2 goals.",
  },
  {
    _id: "2",
    title: "Team Sync",
    platform: "google_meet",
    status: "completed",
    scheduledStart: "2024-04-09T14:00:00Z",
    scheduledEnd: "2024-04-10T10:00:00Z",

    joinUrl: "https://meet.google.com/abc",
    clientId: "CLI-002",
    botDisplayName: "Meeting Recorder",
    notes: "Daily sync for the engineering team.",
  },
  {
    _id: "3",
    title: "Project Kickoff",
    platform: "teams",
    status: "scheduled",
    scheduledStart: "2024-04-11T09:00:00Z",
    scheduledEnd: "2024-04-10T10:00:00Z",

    joinUrl: "https://teams.microsoft.com/l/meetup",
    clientId: "CLI-001",
    botDisplayName: "Recorder Bot Beta",
    notes: "New project starting for Client XYZ.",
  },
  {
    _id: "4",
    title: "1:1 with Manager",
    platform: "zoom",
    status: "draft",
    scheduledStart: "2024-04-10T11:30:00Z",
    scheduledEnd: "2024-04-10T10:00:00Z",

    joinUrl: "https://zoom.us/j/456",
    clientId: "CLI-003",
    botDisplayName: "Meeting Recorder",
    notes: "Personal 1:1 session.",
  },
  {
    _id: "5",
    title: "Architecture Refactor",
    platform: "google_meet",
    status: "scheduled",
    scheduledStart: "2024-04-12T15:00:00Z",
    scheduledEnd: "2024-04-10T10:00:00Z",

    joinUrl: "https://meet.google.com/def",
    clientId: "CLI-002",
    botDisplayName: "Recorder Bot Alpha",
    notes: "Discussing the new microservices architecture.",
  },
  {
    _id: "6",
    title: "Monthly All Hands",
    platform: "teams",
    status: "scheduled",
    scheduledStart: "2024-04-15T10:00:00Z",
    scheduledEnd: "2024-04-10T10:00:00Z",

    joinUrl: "https://teams.microsoft.com/l/all-hands",
    clientId: "CLI-001",
    botDisplayName: "Meeting Recorder",
    notes: "Company-wide updates.",
  },
  {
    _id: "7",
    title: "Customer Success Sync",
    platform: "zoom",
    status: "completed",
    scheduledStart: "2024-04-08T16:00:00Z",
    scheduledEnd: "2024-04-10T10:00:00Z",

    joinUrl: "https://zoom.us/j/789",
    clientId: "CLI-004",
    botDisplayName: "Recorder Bot Beta",
    notes: "Reviewing customer feedback from the last week.",
  },
  {
    _id: "8",
    title: "Engineering Sync",
    platform: "google_meet",
    status: "scheduled",
    scheduledStart: "2024-04-10T08:30:00Z",
    scheduledEnd: "2024-04-10T10:00:00Z",

    joinUrl: "https://meet.google.com/ghi",
    clientId: "CLI-005",
    botDisplayName: "Meeting Recorder",
    notes: "Technical discussion on the recorder core.",
  },
  {
    _id: "9",
    title: "Design Critique",
    platform: "zoom",
    status: "scheduled",
    scheduledStart: "2024-04-11T13:00:00Z",
    scheduledEnd: "2024-04-10T10:00:00Z",

    joinUrl: "https://zoom.us/j/012",
    clientId: "CLI-002",
    botDisplayName: "Meeting Recorder",
    notes: "Reviewing the new admin-web designs.",
  },
  {
    _id: "10",
    title: "Sprint Planning",
    platform: "teams",
    status: "scheduled",
    scheduledStart: "2024-04-14T09:30:00Z",
    scheduledEnd: "2024-04-10T10:00:00Z",

    joinUrl: "https://teams.microsoft.com/l/sprint",
    clientId: "CLI-001",
    botDisplayName: "Recorder Bot Alpha",
    notes: "Planning tasks for Sprint 24.",
  },
];

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<Meeting[]>(MOCK_MEETINGS);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<string>("scheduledStart");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    const fetchMeetings = async () => {
      setLoading(true);
      try {
        const payload = await getMeetings();
        if (payload.data && payload.data.length > 0) {
          const apiData = payload.data.map((m: any) => ({
            _id: m._id,
            title: m.title,
            platform: m.platform,
            status: m.status,
            scheduledStart: m.scheduledStart,
            scheduledEnd: m.scheduledEnd,
            joinUrl: m.joinUrl,
            clientId: m.clientId?._id ?? m.clientId,
            botDisplayName: m.botDisplayName ?? "Meeting Recorder",
            notes: m.notes ?? "",
          }));
          setMeetings((prev) => [...apiData, ...prev.slice(0, 5)]); // Combine for demo
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMeetings();
  }, []);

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

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete meeting "${title}"?`)) {
      setMeetings((prev) => prev.filter((m) => m._id !== id));
    }
  };

  const columns: CommonTableColumn<Meeting>[] = [
    {
      key: "title",
      title: "Meeting",
      width: "20%",
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-medium text-[#1f2d3d]">{row.title}</span>
          <span className="text-[11px] text-slate-400">ID: {row._id}</span>
        </div>
      ),
    },
    {
      key: "clientId",
      title: "Client & Bot",
      width: "15%",
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span className="text-[13px] text-slate-600 font-[500]">
            {row.clientId}
          </span>
          <span className="text-[11px] text-slate-400 italic">
            {row.botDisplayName}
          </span>
        </div>
      ),
    },
    {
      key: "platform",
      title: "Platform",
      width: "12%",
      sortable: true,
      render: (row) => (
        <span className="inline-flex items-center rounded-full bg-[#f1f5f9] px-2 py-0.5 text-[12px] font-[500] capitalize text-[#475569]">
          {row.platform.replace("_", " ")}
        </span>
      ),
    },
    {
      key: "status",
      title: "Status",
      width: "10%",
      sortable: true,
      render: (row) => (
        <span
          className={`font-[500] capitalize text-[13px] ${
            row.status === "completed"
              ? "text-[#2e7d32]"
              : row.status === "scheduled"
                ? "text-[#0a6ed1]"
                : "text-[#64748b]"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: "scheduledStart",
      title: "Scheduled Start",
      width: "12%",
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span>
            {row.scheduledStart
              ? new Date(row.scheduledStart).toLocaleDateString()
              : ""}
          </span>
          <span className="text-[12px] text-slate-500">
            {row.scheduledStart
              ? new Date(row.scheduledStart).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : ""}
          </span>
        </div>
      ),
    },
    {
      key: "scheduledEnd",
      title: "Scheduled End",
      width: "12%",
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span>
            {row.scheduledEnd
              ? new Date(row.scheduledEnd).toLocaleDateString()
              : ""}
          </span>
          <span className="text-[12px] text-slate-500">
            {row.scheduledEnd
              ? new Date(row.scheduledEnd).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : ""}
          </span>
        </div>
      ),
    },
    {
      key: "info",
      title: "Info",
      width: "20%",
      render: (row) => (
        <div className="flex flex-col gap-1">
          <span className="block max-w-[180px] truncate text-[11px] text-[#0a6ed1] underline">
            {row.joinUrl}
          </span>
          {row.notes && (
            <span className="block max-w-[180px] truncate text-[11px] text-slate-400 italic">
              "{row.notes}"
            </span>
          )}
        </div>
      ),
    },
    {
      key: "actions",
      title: "Actions",
      align: "center",
      render: (row) => (
        <div className="flex items-center justify-center gap-1">
          <button
            onClick={() => console.log("Edit:", row._id)}
            className="flex h-[32px] w-[32px] items-center justify-center rounded-full text-slate-500 transition hover:bg-[#f1f5f9] hover:text-[#0a6ed1]"
            title="Edit"
          >
            <PencilIcon />
          </button>
          <button
            onClick={() => handleDelete(row._id, row.title)}
            className="flex h-[32px] w-[32px] items-center justify-center rounded-full text-slate-500 transition hover:bg-[#fef2f2] hover:text-[#ef4444]"
            title="Delete"
          >
            <TrashIcon />
          </button>
        </div>
      ),
    },
  ];

  const processedData = meetings
    .filter((m) => m.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const aValue = a[sortKey as keyof Meeting];
      const bValue = b[sortKey as keyof Meeting];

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
      title="Meetings"
      subtitle="Create meeting jobs and inspect scheduled recordings."
    >
      {isCreateModalOpen ? (
        <MeetingForm onCancel={() => setIsCreateModalOpen(false)} />
      ) : (
        <div className="flex flex-col gap-4">
          <CommonTable
            title="Meeting List"
            count={processedData.length}
            columns={columns}
            data={paginatedData}
            rowKey={(row) => row._id}
            searchValue={search}
            onSearchChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            searchPlaceholder="Search meetings..."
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
            toolbarActions={[
              {
                key: "create",
                label: "Create Meeting",
                variant: "primary",
                onClick: () => setIsCreateModalOpen(true),
              },
              {
                key: "refresh",
                label: "Refresh",
                onClick: () => window.location.reload(),
              },
            ]}
          />
        </div>
      )}
    </PageShell>
  );
}

function PencilIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 6h18" />
      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
}
