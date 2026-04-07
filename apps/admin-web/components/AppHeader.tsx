"use client";

import { Avatar, Button, Icon, Input } from "@ui5/webcomponents-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import "@ui5/webcomponents-icons/dist/menu2.js";
import "@ui5/webcomponents-icons/dist/navigation-left-arrow.js";
import "@ui5/webcomponents-icons/dist/search.js";
import "@ui5/webcomponents-icons/dist/bell.js";
import "@ui5/webcomponents-icons/dist/question-mark.js";
import "@ui5/webcomponents-icons/dist/overflow.js";
import "@ui5/webcomponents-icons/dist/slim-arrow-down.js";

type NavItem = {
  label: string;
  href: string;
  hasDropdown?: boolean;
};

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/" },
  { label: "Meetings", href: "/meetings" },
  { label: "Jobs", href: "/jobs" },
  { label: "Recordings", href: "/recordings" },
];

export default function AppHeader() {
  const pathname = usePathname();
  const [search, setSearch] = useState("");

  if (pathname === "/login" || pathname === "/forgotPassword") return null;

  return (
    <header className="w-full bg-[#f7f7f7]">
      <div className="h-[6px] w-full bg-[#1c1c1c]" />

      <div className="border-b border-[#d9dde3]">
        <div className="flex h-[58px] items-center justify-between px-5">
          <div className="flex min-w-0 items-center shrink-0">
            <div className="mr-2 flex items-center gap-1">
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#1f2937] hover:bg-[#eceff3]"
                aria-label="Open menu"
              >
                <Icon name="menu2" className="text-[18px]" />
              </button>

              <button
                type="button"
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-md text-[#1f2937] hover:bg-[#eceff3]"
                aria-label="Go back"
              >
                <Icon name="navigation-left-arrow" className="text-[16px]" />
              </button>
            </div>

            <div className="flex items-center border-r border-[#d9dde3] pr-2 sm:pr-4">
              <div className="mr-2 sm:mr-3 inline-flex h-[30px] items-center justify-center bg-[#0046ad] px-2 sm:px-3 text-[14px] font-[700] leading-none text-white shrink-0">
                MRP
              </div>
              <span className="hidden md:inline-block whitespace-nowrap text-[15px] font-[700] text-[#004b9b]">
                Meeting Recorder Platform
              </span>
            </div>

            <button
              type="button"
              className="ml-2 sm:ml-4 inline-flex items-center gap-1 sm:gap-2 whitespace-nowrap text-[14px] sm:text-[15px] font-[700] text-[#111827]"
            >
              <span className="hidden lg:inline">Module Switch</span>
              <Icon
                name="slim-arrow-down"
                className="text-[10px] sm:text-[12px]"
              />
            </button>
          </div>

          <div className="mx-2 sm:mx-6 hidden sm:flex flex-1 justify-center min-w-0">
            <div className="w-full max-w-[400px]">
              <Input
                value={search}
                placeholder="Search"
                showClearIcon={false}
                icon={<Icon name="search" />}
                onInput={(e) => setSearch((e.target as any).value)}
                className="sap-header-search w-full"
              />
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0 ml-auto sm:ml-0">
            <button
              type="button"
              className="sm:hidden inline-flex h-8 w-8 items-center justify-center rounded-md text-[#1f2937] hover:bg-[#eceff3]"
              aria-label="Search"
            >
              <Icon name="search" className="text-[18px]" />
            </button>
            <div className="hidden md:flex items-center gap-1">
              <IconButton icon="bell" label="Notifications" />
              <IconButton icon="question-mark" label="Help" />
            </div>
            <IconButton icon="overflow" label="More" />

            <div className="ml-1 sm:ml-2">
              <Avatar size="XS" shape="Circle" className="sap-header-avatar">
                MFC
              </Avatar>
            </div>
          </div>
        </div>

        <div className="flex h-[44px] items-end gap-6 sm:gap-9 px-4 sm:px-11 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative inline-flex h-full items-center gap-1 sm:gap-2 pb-[10px] text-[14px] sm:text-[15px] font-[700] transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#0a6ed1]"
                    : "text-[#111827] hover:text-[#004b9b]"
                }`}
              >
                <span>{item.label}</span>
                {item.hasDropdown && (
                  <Icon
                    name="slim-arrow-down"
                    className="text-[10px] sm:text-[11px]"
                  />
                )}

                {isActive && (
                  <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-[#0a6ed1]" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}

type IconButtonProps = {
  icon: string;
  label: string;
};

function IconButton({ icon, label }: IconButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className="sap-header-icon-btn inline-flex h-8 w-8 items-center justify-center rounded-full text-[#111827] hover:bg-[#eceff3] focus:outline-none"
    >
      <Icon name={icon} className="text-[18px]" />
    </button>
  );
}
