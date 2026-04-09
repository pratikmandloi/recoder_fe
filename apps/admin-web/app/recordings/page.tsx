"use client";

import React, { useState, useEffect } from "react";
import { PageShell } from "../../components/PageShell";
import CommonTable, {
  CommonTableColumn,
} from "../../components/common/CommonTable";
import { ConfirmDialog } from "../../components/common/ConfirmDialog";

function formatBytes(bytes: number, decimals = 2) {
  if (!+bytes) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export interface Recording {
  _id: string;
  meetingTitle: string;
  storageKey: string;
  fileSize: number;
  duration: number;
  publicOrSignedUrl: string;
  createdAt: string;
  companyName: string;
}

export interface GroupedRecording {
  id: string;
  companyName: string;
  date: string;
  totalDuration: number;
  totalSize: number;
  recordings: Recording[];
}

const MOCK_RECORDINGS: Recording[] = [
  {
    _id: "1",
    companyName: "Acme Corp",
    meetingTitle: "Town Hall Meeting",
    storageKey: "recording_20240401_1000.mp4",
    fileSize: 125829120,
    duration: 3600,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-01 10:00:00",
  },
  {
    _id: "2",
    companyName: "Acme Corp",
    meetingTitle: "Product Sync",
    storageKey: "recording_20240401_1130.mp4",
    fileSize: 47185920,
    duration: 1800,
    publicOrSignedUrl: "#",
    createdAt: "2025-04-01 11:30:00",
  },
  {
    _id: "3",
    companyName: "Acme Corp",
    meetingTitle: "Product Sync",
    storageKey: "recording_20240401_1130.mp4",
    fileSize: 47185920,
    duration: 1800,
    publicOrSignedUrl: "#",
    createdAt: "2025-04-01 11:30:00",
  },
  {
    _id: "4",
    companyName: "Acme Corp",
    meetingTitle: "Product Sync",
    storageKey: "recording_20240401_1130.mp4",
    fileSize: 47185920,
    duration: 1800,
    publicOrSignedUrl: "#",
    createdAt: "2025-04-01 11:30:00",
  },
  {
    _id: "15",
    companyName: "Acme Corp",
    meetingTitle: "Product Sync",
    storageKey: "recording_20240401_1130.mp4",
    fileSize: 47185920,
    duration: 1800,
    publicOrSignedUrl: "#",
    createdAt: "2025-04-01 11:30:00",
  },
  {
    _id: "16",
    companyName: "Acme Corp",
    meetingTitle: "Product Sync",
    storageKey: "recording_20240401_1130.mp4",
    fileSize: 47185920,
    duration: 1800,
    publicOrSignedUrl: "#",
    createdAt: "2025-04-01 11:30:00",
  },
  {
    _id: "17",
    companyName: "Acme Corp",
    meetingTitle: "Product Sync",
    storageKey: "recording_20240401_1130.mp4",
    fileSize: 47185920,
    duration: 1800,
    publicOrSignedUrl: "#",
    createdAt: "2025-04-01 11:30:00",
  },
  {
    _id: "18",
    companyName: "Acme Corp",
    meetingTitle: "Product Sync",
    storageKey: "recording_20240401_1130.mp4",
    fileSize: 47185920,
    duration: 1800,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-01 11:30:00",
  },
  {
    _id: "19",
    companyName: "Acme Corp",
    meetingTitle: "Product Sync",
    storageKey: "recording_20240401_1130.mp4",
    fileSize: 47185920,
    duration: 1800,
    publicOrSignedUrl: "#",
    createdAt: "2025-04-01 11:30:00",
  },
  {
    _id: "20",
    companyName: "Acme Corp",
    meetingTitle: "Product Sync",
    storageKey: "recording_20240401_1130.mp4",
    fileSize: 47185920,
    duration: 1800,
    publicOrSignedUrl: "#",
    createdAt: "2025-04-01 11:30:00",
  },
  {
    _id: "3",
    companyName: "Tech Nova",
    meetingTitle: "Client Kickoff",
    storageKey: "recording_20240402_0900.mp4",
    fileSize: 188743680,
    duration: 5400,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-02 09:00:00",
  },
  {
    _id: "4",
    companyName: "Tech Nova",
    meetingTitle: "Engineering Standup",
    storageKey: "recording_20240402_1000.mp4",
    fileSize: 15728640,
    duration: 900,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-02 10:00:00",
  },
  {
    _id: "5",
    companyName: "Acme Corp",
    meetingTitle: "Design Review",
    storageKey: "recording_20240403_1400.mp4",
    fileSize: 94371840,
    duration: 2700,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-03 14:00:00",
  },
  {
    _id: "6",
    companyName: "Omni Consumer Products",
    meetingTitle: "Weekly Briefing",
    storageKey: "recording_20240404_0800.mp4",
    fileSize: 62914560,
    duration: 3600,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-04 08:00:00",
  },
  {
    _id: "7",
    companyName: "Omni Consumer Products",
    meetingTitle: "Board Meeting",
    storageKey: "recording_20240404_1100.mp4",
    fileSize: 262144000,
    duration: 7200,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-04 11:00:00",
  },
  {
    _id: "8",
    companyName: "Acme Corp",
    meetingTitle: "Training Session",
    storageKey: "recording_20240405_1300.mp4",
    fileSize: 314572800,
    duration: 10800,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-01 13:00:00", // grouped with top
  },
  {
    _id: "9",
    companyName: "Acme Corp",
    meetingTitle: "Feedback Loop",
    storageKey: "recording_20240405_1600.mp4",
    fileSize: 26214400,
    duration: 1200,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-01 16:00:00", // grouped with top
  },
  {
    _id: "10",
    companyName: "Tech Nova",
    meetingTitle: "Interview: Jane Doe",
    storageKey: "recording_20240406_1000.mp4",
    fileSize: 78643200,
    duration: 2700,
    publicOrSignedUrl: "#",
    createdAt: "2024-04-06 10:00:00",
  },
];

import { getRecordings } from "../../lib/api";

export default function RecordingsPage() {
  const [recordings, setRecordings] = useState<Recording[]>(MOCK_RECORDINGS);
  const [searchValue, setSearchValue] = useState("");
  const [sortKey, setSortKey] = useState<string>("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Pagination & Loading
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // Track downloaded recordings (Frontend Only)
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("mrp_downloaded_recordings");
    if (saved) {
      try {
        setDownloadedIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse downloaded recordings", e);
      }
    }
  }, []);

  const handleDownload = (id: string, url: string, storageKey: string) => {
    // If it's a real download, you might want to trigger it here
    // For now, we just mark it as downloaded
    if (!downloadedIds.includes(id)) {
      const newIds = [...downloadedIds, id];
      setDownloadedIds(newIds);
      localStorage.setItem("mrp_downloaded_recordings", JSON.stringify(newIds));
    }
  };

  useEffect(() => {
    const fetchRecordings = async () => {
      setLoading(true);
      try {
        const payload = await getRecordings();
        if (payload.data) {
          setRecordings(payload.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecordings();
  }, []);

  // Delete Confirmation State
  const [deleteConfirmInfo, setDeleteConfirmInfo] = useState<{
    id: string;
    title: string;
  } | null>(null);

  const handleDelete = (id: string, meetingTitle: string) => {
    setDeleteConfirmInfo({ id, title: meetingTitle });
  };

  const confirmDelete = () => {
    if (deleteConfirmInfo) {
      setRecordings((prev) =>
        prev.filter((r) => r._id !== deleteConfirmInfo.id),
      );
      setDeleteConfirmInfo(null);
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

  // Group readings day-wise per company
  const groupedDataObj = recordings.reduce(
    (acc, recording) => {
      const dateOnly = recording.createdAt.split(" ")[0];
      const key = `${recording.companyName}_${dateOnly}`;

      if (!acc[key]) {
        acc[key] = {
          id: key,
          companyName: recording.companyName,
          date: dateOnly,
          totalDuration: 0,
          totalSize: 0,
          recordings: [],
        };
      }

      acc[key].totalDuration += recording.duration;
      acc[key].totalSize += recording.fileSize;
      acc[key].recordings.push(recording);

      return acc;
    },
    {} as Record<string, GroupedRecording>,
  );

  let groupedData = Object.values(groupedDataObj);

  // Search
  groupedData = groupedData.filter(
    (g: GroupedRecording) =>
      g.companyName.toLowerCase().includes(searchValue.toLowerCase()) ||
      g.date.includes(searchValue) ||
      g.recordings.some((r) =>
        r.meetingTitle.toLowerCase().includes(searchValue.toLowerCase()),
      ),
  );

  // Sort
  groupedData = groupedData.sort((a, b) => {
    const aValue = a[sortKey as keyof GroupedRecording] as string | number;
    const bValue = b[sortKey as keyof GroupedRecording] as string | number;

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const paginatedData = groupedData.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  const mainColumns: CommonTableColumn<GroupedRecording>[] = [
    {
      key: "companyName",
      title: "Company",
      width: "35%",
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-[600] text-[#1f2d3d] text-[15px]">
            {row.companyName}
          </span>
          <span className="text-[12px] text-slate-500">
            {row.recordings.length} Recordings
          </span>
        </div>
      ),
    },
    {
      key: "date",
      title: "Date",
      width: "25%",
      sortable: true,
      render: (row) => (
        <span className="text-[#1f2d3d] font-medium">{row.date}</span>
      ),
    },
    {
      key: "totalSize",
      title: "Total Size",
      sortable: true,
      render: (row) => formatBytes(row.totalSize),
    },
    {
      key: "totalDuration",
      title: "Total Duration",
      sortable: true,
      render: (row) => {
        const h = Math.floor(row.totalDuration / 3600);
        const m = Math.floor((row.totalDuration % 3600) / 60);
        return `${h > 0 ? `${h}h ` : ""}${m}m`;
      },
    },
    {
      key: "actions",
      title: "Actions",
      align: "center",
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              console.log("Opening group...", row.id);
            }}
            className="text-[#0a6ed1] hover:text-blue-800"
            title="Open All"
          >
            <OpenIcon />
          </button>
          {/* <button
            onClick={(e) => {
              e.stopPropagation();
              console.log("Downloading group...", row.id);
            }}
            className="text-[#0a6ed1] hover:text-blue-800"
            title="Download All"
          >
            <DownloadIcon />
          </button> */}
        </div>
      ),
    },
  ];

  return (
    <PageShell
      title="Recordings"
      subtitle="Grouped by Company and Date. Expand rows to view individual recordings."
    >
      <CommonTable<GroupedRecording>
        title="Grouped Recordings"
        count={groupedData.length}
        columns={mainColumns}
        data={paginatedData}
        rowKey={(row) => row.id}
        searchValue={searchValue}
        onSearchChange={(val) => {
          setSearchValue(val);
          setPage(1);
        }}
        searchPlaceholder="Search company or meeting..."
        sortKey={sortKey}
        sortOrder={sortOrder}
        onSort={handleSort}
        loading={loading}
        page={page}
        pageSize={pageSize}
        totalCount={groupedData.length}
        onPageChange={setPage}
        toolbarActions={[]}
        expandable={{
          expandedRowRender: (record: GroupedRecording) => {
            return (
              <div className="flex flex-col w-full bg-white border border-[#e2e8f0] rounded-lg overflow-hidden max-h-[300px] overflow-y-auto">
                <table className="w-full text-left text-[13px] border-collapse">
                  <thead className="bg-[#f8fafc] border-b border-[#e2e8f0] sticky top-0 z-10 shadow-sm">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold text-slate-600">
                        Meeting Title
                      </th>
                      <th className="px-4 py-2.5 font-semibold text-slate-600">
                        Storage Key
                      </th>
                      <th className="px-4 py-2.5 font-semibold text-slate-600">
                        Size
                      </th>
                      <th className="px-4 py-2.5 font-semibold text-slate-600">
                        Duration
                      </th>
                      <th className="px-4 py-2.5 font-semibold text-slate-600 text-center">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e8f0]">
                    {record.recordings.map((rec) => (
                      <tr
                        key={rec._id}
                        className="hover:bg-[#f1f5f9] transition-colors"
                      >
                        <td className="px-4 py-3 font-medium text-slate-800">
                          {rec.meetingTitle}
                        </td>
                        <td className="px-4 py-3 text-slate-500 font-mono text-[12px]">
                          {rec.storageKey}
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {formatBytes(rec.fileSize)}
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {Math.floor(rec.duration / 3600) > 0
                            ? `${Math.floor(rec.duration / 3600)}h `
                            : ""}
                          {Math.floor((rec.duration % 3600) / 60)}m
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <a
                              href={rec.publicOrSignedUrl}
                              target="_blank"
                              className="text-[#0a6ed1] hover:text-blue-800"
                              title="Open"
                            >
                              <OpenIcon />
                            </a>
                            <button
                              onClick={() =>
                                handleDownload(
                                  rec._id,
                                  rec.publicOrSignedUrl,
                                  rec.storageKey,
                                )
                              }
                              className="text-[#0a6ed1] hover:text-blue-800"
                              title="Download"
                            >
                              <DownloadIcon />
                            </button>
                            {downloadedIds.includes(rec._id) && (
                              <button
                                onClick={() =>
                                  handleDelete(rec._id, rec.meetingTitle)
                                }
                                className="text-red-500 hover:text-red-700"
                                title="Delete"
                              >
                                <DeleteIcon />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          },
        }}
      />

      <ConfirmDialog
        isOpen={!!deleteConfirmInfo}
        title="Confirm Deletion"
        message={`Are you sure you want to delete the recording for "${deleteConfirmInfo?.title}"?\n\n⚠️ Please check if you have downloaded or backed up this recording.\nThis action will permanently delete it from the cloud and cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirmInfo(null)}
      />
    </PageShell>
  );
}

function OpenIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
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
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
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
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
}
