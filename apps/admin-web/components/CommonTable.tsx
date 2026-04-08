"use client";

import {
  Icon,
  Input,
  Button,
  CheckBox,
  Switch,
  Avatar,
} from "@ui5/webcomponents-react";
import { ReactNode, useState } from "react";

import "@ui5/webcomponents-icons/dist/search.js";
import "@ui5/webcomponents-icons/dist/add.js";
import "@ui5/webcomponents-icons/dist/edit.js";
import "@ui5/webcomponents-icons/dist/delete.js";
import "@ui5/webcomponents-icons/dist/copy.js";
import "@ui5/webcomponents-icons/dist/paste.js";
import "@ui5/webcomponents-icons/dist/settings.js";
import "@ui5/webcomponents-icons/dist/grid.js";
import "@ui5/webcomponents-icons/dist/print.js";
import "@ui5/webcomponents-icons/dist/navigation-right-arrow.js";
import "@ui5/webcomponents-icons/dist/menu.js";

export type Column<T> = {
  key: string;
  label: string;
  width?: string;
  render?: (value: any, row: T) => ReactNode;
  align?: "left" | "center" | "right";
};

type CommonTableProps<T> = {
  title: string;
  count?: number;
  data: T[];
  columns: Column<T>[];
  onSearch?: (query: string) => void;
  onCreate?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
};

export default function CommonTable<T extends { id: string | number }>({
  title,
  count,
  data,
  columns,
  onSearch,
  onCreate,
  onEdit,
  onDelete,
}: CommonTableProps<T>) {
  const [search, setSearch] = useState("");

  const handleSearch = (e: any) => {
    const value = e.target.value;
    setSearch(value);
    onSearch?.(value);
  };

  return (
    <div className="flex flex-col w-full h-full bg-white border border-[#d9dde3] rounded-sm overflow-hidden sap-common-table">
      {/* Table Header Action Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2 border-b border-[#d9dde3] gap-y-2">
        <div className="flex items-center gap-2">
          <h2 className="text-[16px] font-[700] text-[#111827]">
            {title} {count !== undefined && `(${count})`}
          </h2>
        </div>

        <div className="flex items-center gap-2 flex-1 justify-end min-w-0">
          <div className="max-w-[300px] w-full hidden sm:block">
            <Input
              value={search}
              placeholder="Search"
              showClearIcon
              icon={<Icon name="search" />}
              onInput={handleSearch}
              className="sap-table-search w-full"
            />
          </div>

          <div className="flex items-center gap-1 ml-2 border-l border-[#d9dde3] pl-2">
            <button
              onClick={onCreate}
              className="bg-[#0070f2] hover:bg-[#005bbd] text-white px-4 py-1.5 rounded-full text-[14px] font-[700] transition-colors whitespace-nowrap"
            >
              Create
            </button>
            <button className="text-[#0070f2] hover:bg-[#eceff3] px-3 py-1.5 rounded-md text-[14px] font-[500] whitespace-nowrap">
              Edit
            </button>
            <button className="text-[#0070f2] hover:bg-[#eceff3] px-3 py-1.5 rounded-md text-[14px] font-[500] whitespace-nowrap">
              Delete
            </button>
            <button className="text-[#0070f2] hover:bg-[#eceff3] px-3 py-1.5 rounded-md text-[14px] font-[500] hidden md:inline-block whitespace-nowrap">
              Copy
            </button>
            <button className="text-[#0070f2] hover:bg-[#eceff3] px-3 py-1.5 rounded-md text-[14px] font-[500] hidden md:inline-block whitespace-nowrap border-r border-[#d9dde3] pr-4">
              Paste
            </button>

            <div className="flex items-center gap-1 border-l border-[#d9dde3] pl-1 ml-1">
              <TableToolBtn icon="settings" />
              <TableToolBtn icon="grid" className="hidden xs:inline-flex" />
              <TableToolBtn icon="print" className="hidden xs:inline-flex" />
            </div>
          </div>
        </div>
      </div>

      {/* Table Content Area */}
      <div className="flex-1 overflow-auto relative no-scrollbar">
        <table className="w-full border-collapse text-left min-w-[800px]">
          <thead className="sticky top-0 bg-[#f7f7f7] z-10 border-b border-[#d9dde3]">
            <tr>
              <th className="w-[48px] p-2 text-center border-r border-[#d9dde3]">
                <Icon name="menu" className="text-[14px] text-[#526274]" />
              </th>
              <th className="w-[48px] p-2 text-center border-r border-[#d9dde3]">
                <CheckBox />
              </th>
              <th className="w-[48px] p-2 text-center border-r border-[#d9dde3]">
                <Icon name="grid" className="text-[14px] text-[#526274]" />
              </th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{ width: col.width }}
                  className="p-3 text-[13px] font-[700] text-[#526274] border-r border-[#d9dde3] whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr
                key={row.id}
                className={`group border-b border-[#d9dde3] hover:bg-[#f0f4f9] transition-colors ${
                  idx % 2 === 0 ? "bg-white" : "bg-[#fbfcfc]"
                }`}
              >
                <td className="p-2 text-center border-r border-[#d9dde3] cursor-move">
                  <Icon
                    name="grid"
                    className="text-[12px] text-[#9ca3af] opacity-0 group-hover:opacity-100"
                  />
                </td>
                <td className="p-2 text-center border-r border-[#d9dde3]">
                  <CheckBox />
                </td>
                <td className="p-2 text-center border-r border-[#d9dde3]">
                  <div className="w-8 h-8 rounded bg-[#f1f5f9] flex items-center justify-center">
                    <Icon name="grid" className="text-[14px] text-[#64748b]" />
                  </div>
                </td>
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`p-3 text-[14px] text-[#111827] border-r border-[#d9dde3] ${
                      col.align === "right"
                        ? "text-right"
                        : col.align === "center"
                          ? "text-center"
                          : ""
                    }`}
                  >
                    {col.render
                      ? col.render((row as any)[col.key], row)
                      : (row as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TableToolBtn({
  icon,
  className = "",
}: {
  icon: string;
  className?: string;
}) {
  return (
    <button
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md text-[#0070f2] hover:bg-[#eceff3] transition-colors ${className}`}
    >
      <Icon name={icon} className="text-[18px]" />
    </button>
  );
}
