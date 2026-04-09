"use client";

import {
  Avatar,
  Button,
  Icon,
  Input,
  ResponsivePopover,
  List,
  ListItemStandard,
} from "@ui5/webcomponents-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { ConfirmDialog } from "./common/ConfirmDialog";
import { logoutUser } from "../lib/api";

import "@ui5/webcomponents-icons/dist/menu2.js";
import "@ui5/webcomponents-icons/dist/navigation-left-arrow.js";
import "@ui5/webcomponents-icons/dist/search.js";
import "@ui5/webcomponents-icons/dist/bell.js";
import "@ui5/webcomponents-icons/dist/question-mark.js";
import "@ui5/webcomponents-icons/dist/overflow.js";
import "@ui5/webcomponents-icons/dist/slim-arrow-down.js";
import "@ui5/webcomponents-icons/dist/log.js";
import "@ui5/webcomponents-icons/dist/employee.js";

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

  const [isPopoverOpen, setPopoverOpen] = useState(false);
  const avatarRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [isLogoutConfirmOpen, setLogoutConfirmOpen] = useState(false);

  const handleLogoutClick = () => {
    setPopoverOpen(false);
    setLogoutConfirmOpen(true);
  };

  const handleConfirmLogout = () => {
    logoutUser();
  };
  useEffect(() => {
    setIsReady(true);
  }, []);

  if (pathname === "/login" || pathname === "/forgotPassword") return null;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#f7f7f7]">
      <div className=" w-full bg-[#1c1c1c]" />

      <div className="border-b border-[#d9dde3]">
        <div className="flex h-[58px] items-center justify-between px-5">
          <div className="flex min-w-0 items-center shrink-0">
            <div className="flex items-center border-r border-[#d9dde3] pr-2 sm:pr-4">
              <div className="mr-2 sm:mr-3 inline-flex h-[30px] items-center justify-center bg-[#0046ad] px-2 sm:px-3 text-[14px] font-[700] leading-none text-white shrink-0">
                MRP
              </div>
              <span className="hidden md:inline-block whitespace-nowrap text-[15px] font-[700] text-[#004b9b]">
                Meeting Recorder Platform
              </span>
            </div>
          </div>

          <div className="mx-2 sm:mx-6 flex flex-1 justify-center min-w-0">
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

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <div className="hidden md:flex items-center gap-1">
              <IconButton icon="bell" label="Notifications" />
            </div>

            <div
              className="ml-1 sm:ml-2 cursor-pointer"
              ref={avatarRef}
              onClick={() => setPopoverOpen(true)}
            >
              <Avatar
                size="XS"
                shape="Circle"
                className="sap-header-avatar"
              ></Avatar>
            </div>
          </div>
        </div>
        {isReady && avatarRef.current && (
          <ResponsivePopover
            opener={avatarRef.current}
            open={isPopoverOpen}
            onClose={() => setPopoverOpen(false)}
            className="profile-popover"
          >
            <List
              onItemClick={(e) => {
                if (e.detail.item.dataset.key === "logout") {
                  handleLogoutClick();
                }
              }}
            >
              <ListItemStandard data-key="logout" icon="log">
                Logout
              </ListItemStandard>
            </List>
          </ResponsivePopover>
        )}

        {isReady && isLogoutConfirmOpen && (
          <ConfirmDialog
            isOpen={isLogoutConfirmOpen}
            title="Confirm Logout"
            message="Are you sure you want to log out of the Meeting Recorder Platform?"
            confirmText="Log Out"
            onConfirm={handleConfirmLogout}
            onCancel={() => setLogoutConfirmOpen(false)}
          />
        )}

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
