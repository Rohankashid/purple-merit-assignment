"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart2,
  BookOpen,
  Calendar,
  ChevronRight,
  ChevronsUpDown,
  Gem,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  Send,
  Sparkles,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import { useAppState } from "@/lib/app-state";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  activeMatch?: (pathname: string) => boolean;
}

const NAV_GROUPS: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "OVERVIEW",
    items: [
      {
        label: "Home",
        href: "/home",
        icon: Home,
        activeMatch: (p) => p === "/home",
      },
      {
        label: "Bookings",
        href: "/bookings",
        icon: Calendar,
        activeMatch: (p) => p.startsWith("/bookings"),
      },
      {
        label: "Messages",
        href: "/messages",
        icon: MessageSquare,
        activeMatch: (p) => p === "/messages",
      },
      {
        label: "Analytics",
        href: "/analytics",
        icon: BarChart2,
        activeMatch: (p) => p === "/analytics",
      },
    ],
  },
  {
    title: "MAIN",
    items: [
      {
        label: "Brands & Work",
        href: "/brands",
        icon: Gem,
        badge: 3,
        activeMatch: (p) => p === "/brands",
      },
      {
        label: "DM Automation",
        href: "/dm-automation",
        icon: Zap,
        activeMatch: (p) => p === "/dm-automation",
      },
      {
        label: "Scheduling Posts",
        href: "/scheduling",
        icon: Send,
        activeMatch: (p) => p === "/scheduling",
      },
    ],
  },
  {
    title: "MORE",
    items: [
      {
        label: "Wallet & Earnings",
        href: "/wallet",
        icon: Wallet,
        activeMatch: (p) => p === "/wallet",
      },
      {
        label: "Learn & Earn",
        href: "/learn",
        icon: BookOpen,
        activeMatch: (p) => p === "/learn",
      },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { profile } = useAppState();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#f8f9fa] border-r border-[#eceef1] px-3.5 py-4 w-[240px]">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-1.5">
          <Link
            href="/bookings"
            className="flex items-center gap-2.5 text-[14.5px] font-semibold tracking-tight text-gray-900"
          >
            <span
              aria-hidden="true"
              className="h-5 w-5 rounded-md bg-[#141416] inline-block shrink-0"
            />
            <span>Creators.app</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden rounded-md p-1 text-gray-500 hover:bg-gray-200/60 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* YOUR WEBSITE Pill */}
        <div className="mt-5">
          <p className="px-1.5 text-[10px] font-semibold tracking-[0.06em] text-gray-400 uppercase">
            YOUR WEBSITE
          </p>
          <Link
            href="/onboarding/website"
            className="mt-2 flex items-center justify-between rounded-xl border border-gray-200/80 bg-white px-2.5 py-2 shadow-2xs hover:border-gray-300 transition-colors"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Avatar
                name={`${profile.firstName} ${profile.lastName}`}
                src={profile.avatarUrl}
                size="sm"
                variant="dark"
              />
              <span className="truncate text-[12px] font-medium text-gray-800">
                creators.app/{profile.username || "aanya"}
              </span>
            </div>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400 shrink-0" />
          </Link>
        </div>

        {/* Nav Groups */}
        <nav aria-label="Primary navigation" className="mt-6 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="px-2 text-[10px] font-semibold tracking-[0.06em] text-gray-400 uppercase">
                {group.title}
              </p>
              <ul className="mt-1.5 space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.activeMatch
                    ? item.activeMatch(pathname)
                    : false;
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] transition-colors",
                          isActive
                            ? "bg-white font-medium text-gray-900 shadow-2xs border border-gray-200/70"
                            : "text-gray-600 hover:bg-gray-200/50 hover:text-gray-900"
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-gray-500 stroke-[1.75]" />
                          <span>{item.label}</span>
                        </span>
                        {item.badge && (
                          <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ef4444] px-1 text-[10px] font-semibold text-white">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom User Switcher */}
      <div className="relative pt-4">
        {menuOpen && (
          <div className="mb-2 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg text-[12.5px]">
            <Link
              href="/onboarding/website"
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Sparkles className="h-3.5 w-3.5 text-gray-500" />
              Customize website
            </Link>
            <Link
              href="/"
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-gray-700 hover:bg-gray-100"
            >
              <LogOut className="h-3.5 w-3.5 text-gray-500" />
              Sign out to login flow
            </Link>
          </div>
        )}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex w-full items-center justify-between rounded-xl border border-gray-200/80 bg-white px-2.5 py-2 text-left hover:border-gray-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Avatar name="Karina Dang" size="sm" />
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-medium text-gray-900">
                Karina Dang
              </p>
              <p className="truncate text-[10.5px] text-gray-400">
                karinadang.design@gmail.com
              </p>
            </div>
          </div>
          <ChevronsUpDown className="h-3.5 w-3.5 text-gray-400 shrink-0" />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
        <Link
          href="/bookings"
          className="flex items-center gap-2 text-[14px] font-semibold text-gray-900"
        >
          <span className="h-5 w-5 rounded-md bg-[#141416] inline-block" />
          <span>Creators.app</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="rounded-lg border border-gray-200 p-1.5 text-gray-700 hover:bg-gray-50 cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
