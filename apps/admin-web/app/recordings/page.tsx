"use client";

import { useState, useEffect } from "react";
import { PageShell } from "../../components/PageShell";
import { formatBytes } from "@mrp/shared-utils";
import CommonTable, {
  CommonTableColumn,
} from "../../components/common/CommonTable";

interface Recording {
  _id: string;
  meetingTitle: string;
  storageKey: string;
  fileSize: number;
  duration: number;
  publicOrSignedUrl: string;
  createdAt: string;
}

const MOCK_RECORDINGS: Recording[] = [
  {
    _id: "1",
    meetingTitle: "Town Hall Meeting",
    storageKey: "recording_20240401_1000.mp4",
    fileSize: 125829120,
    duration: 3600,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-01 10:00:00",
  },
  {
    _id: "2",
    meetingTitle: "Product Sync",
    storageKey: "recording_20240401_1130.mp4",
    fileSize: 47185920,
    duration: 1800,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-01 11:30:00",
  },
  {
    _id: "3",
    meetingTitle: "Client Kickoff",
    storageKey: "recording_20240402_0900.mp4",
    fileSize: 188743680,
    duration: 5400,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-02 09:00:00",
  },
  {
    _id: "4",
    meetingTitle: "Engineering Standup",
    storageKey: "recording_20240402_1000.mp4",
    fileSize: 15728640,
    duration: 900,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-02 10:00:00",
  },
  {
    _id: "5",
    meetingTitle: "Design Review",
    storageKey: "recording_20240403_1400.mp4",
    fileSize: 94371840,
    duration: 2700,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-03 14:00:00",
  },
  {
    _id: "6",
    meetingTitle: "Weekly Briefing",
    storageKey: "recording_20240404_0800.mp4",
    fileSize: 62914560,
    duration: 3600,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-04 08:00:00",
  },
  {
    _id: "7",
    meetingTitle: "Board Meeting",
    storageKey: "recording_20240404_1100.mp4",
    fileSize: 262144000,
    duration: 7200,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-04 11:00:00",
  },
  {
    _id: "8",
    meetingTitle: "Training Session",
    storageKey: "recording_20240405_1300.mp4",
    fileSize: 314572800,
    duration: 10800,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-05 13:00:00",
  },
  {
    _id: "9",
    meetingTitle: "Feedback Loop",
    storageKey: "recording_20240405_1600.mp4",
    fileSize: 26214400,
    duration: 1200,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-05 16:00:00",
  },
  {
    _id: "10",
    meetingTitle: "Interview: Jane Doe",
    storageKey: "recording_20240406_1000.mp4",
    fileSize: 78643200,
    duration: 2700,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-06 10:00:00",
  },
];

export default function RecordingsPage() {
  const [recordings, setRecordings] = useState<Recording[]>(MOCK_RECORDINGS);
  const [searchValue, setSearchValue] = useState("");
  const [sortKey, setSortKey] = useState<string>("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Pagination & Loading
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [page, searchValue, sortKey, sortOrder]);

  const handleDelete = (id: string, meetingTitle: string) => {
    if (
      confirm(
        `Are you sure you want to delete recording for "${meetingTitle}"?`,
      )
    ) {
      setRecordings((prev) => prev.filter((r) => r._id !== id));
    }
  };

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
    setPage(1);
  };

  const columns: CommonTableColumn<Recording>[] = [
    {
      key: "meetingTitle",
      title: "Meeting Title",
      width: "30%",
      sortable: true,
      render: (row) => (
        <span className="font-medium text-[#1f2d3d]">{row.meetingTitle}</span>
      ),
    },
    {
      key: "storageKey",
      title: "Storage Key",
      width: "25%",
      sortable: true,
      render: (row) => (
        <span className="text-[#64748b] font-mono text-[13px]">
          {row.storageKey}
        </span>
      ),
    },
    {
      key: "fileSize",
      title: "Size",
      sortable: true,
      render: (row) => formatBytes(row.fileSize),
    },
    {
      key: "duration",
      title: "Duration",
      sortable: true,
      render: (row) => {
        const h = Math.floor(row.duration / 3600);
        const m = Math.floor((row.duration % 3600) / 60);
        return `${h > 0 ? `${h}h ` : ""}${m}m`;
      },
    },
    {
      key: "createdAt",
      title: "Created At",
      sortable: true,
      render: (row) => row.createdAt,
    },
    {
      key: "actions",
      title: "Actions",
      align: "center",
      render: (row) => (
        <div className="flex items-center justify-center gap-1">
          <a
            href={row.publicOrSignedUrl}
            target="_blank"
            className="flex h-[32px] w-[32px] items-center justify-center rounded-full text-[#0a6ed1] transition hover:bg-[#edf5ff]"
            title="Open"
          >
            <OpenIcon />
          </a>
          <button
            onClick={() => console.log("Downloading...", row.storageKey)}
            className="flex h-[32px] w-[32px] items-center justify-center rounded-full text-[#0a6ed1] transition hover:bg-[#edf5ff]"
            title="Download"
          >
            <DownloadIcon />
          </button>
          <button
            onClick={() => handleDelete(row._id, row.meetingTitle)}
            className="flex h-[32px] w-[32px] items-center justify-center rounded-full text-[#ef4444] transition hover:bg-[#fef2f2]"
            title="Delete"
          >
            <DeleteIcon />
          </button>
        </div>
      ),
    },
  ];

  const processedData = recordings
    .filter(
      (r: Recording) =>
        r.meetingTitle.toLowerCase().includes(searchValue.toLowerCase()) ||
        r.storageKey.toLowerCase().includes(searchValue.toLowerCase()),
    )
    .sort((a: Recording, b: Recording) => {
      const aValue = a[sortKey as keyof Recording];
      const bValue = b[sortKey as keyof Recording];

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
      title="Recordings"
      subtitle="Completed artifacts stored through the S3-compatible storage layer."
    >
      <CommonTable
        title="All Recordings"
        count={processedData.length}
        columns={columns}
        data={paginatedData}
        rowKey={(row) => row._id}
        searchValue={searchValue}
        onSearchChange={(val) => {
          setSearchValue(val);
          setPage(1);
        }}
        searchPlaceholder="Search recordings..."
        sortKey={sortKey}
        sortOrder={sortOrder}
        onSort={handleSort}
        loading={loading}
        page={page}
        pageSize={pageSize}
        totalCount={processedData.length}
        onPageChange={setPage}
        toolbarActions={[
          {
            key: "export",
            label: "Export CSV",
            variant: "default",
            onClick: () => console.log("Exporting..."),
          },
        ]}
      />
    </PageShell>
  );
}

function OpenIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <path d="M15 3h6v6" />
      <path d="M10 14L21 3" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <path d="M7 10l5 5 5-5" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
}
