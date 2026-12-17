"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Send,
  Sparkles,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useAppState } from "@/lib/app-state";

export function HomeOverview() {
  const { profile } = useAppState();
  const firstName = profile.firstName || "Aanya";

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-8 sm:py-7 space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
            Good afternoon, {firstName}
          </h1>
          <p className="mt-0.5 text-[13px] text-gray-500">
            Here&apos;s what&apos;s happening with your creator page today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/onboarding/website">
            <Button variant="outline" size="md">
              <ArrowUpRight className="h-4 w-4" />
              Preview website
            </Button>
          </Link>
          <Link href="/bookings">
            <Button variant="primary" size="md">
              <Calendar className="h-4 w-4" />
              View bookings
            </Button>
          </Link>
        </div>
      </header>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          { label: "Total revenue · Oct", value: "₹42,800", delta: "+18%" },
          { label: "Storefront visits", value: "12,480", delta: "+24%" },
          { label: "1:1 call bookings", value: "18", delta: "+6" },
          { label: "Active subscribers", value: "340", delta: "+14" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-gray-200/80 bg-[#fafafa] p-4"
          >
            <p className="text-[11.5px] font-medium text-gray-500">
              {kpi.label}
            </p>
            <p className="mt-1.5 text-[22px] font-bold tracking-tight text-gray-900">
              {kpi.value}
            </p>
            <p className="mt-2 flex items-center gap-1 text-[11.5px] font-medium text-emerald-700">
              <TrendingUp className="h-3.5 w-3.5" />
              {kpi.delta}{" "}
              <span className="font-normal text-gray-500">vs last month</span>
            </p>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-2xl border border-gray-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-gray-900">
              Recent activity
            </h2>
            <Link
              href="/bookings"
              className="text-[12px] font-medium text-gray-600 hover:text-gray-900"
            >
              Open bookings ›
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {[
              {
                name: "Priya Sharma",
                action: "Requested a 30 min Video call · ₹1,500",
                time: "18m ago",
                badge: "Action needed",
              },
              {
                name: "Zomato Partnerships",
                action: "AI agent captured collab brief (₹45,000 budget)",
                time: "1h ago",
                badge: "Brand",
              },
              {
                name: "Kabir Singh",
                action: "Confirmed today's 4:00 PM Video call",
                time: "3h ago",
                badge: "Upcoming",
              },
              {
                name: "Rohan Mehta",
                action: "Requested a 15 min Voice call · ₹800",
                time: "5h ago",
                badge: "Action needed",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={item.name} size="sm" />
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-gray-900 truncate">
                      {item.name}
                    </p>
                    <p className="text-[12px] text-gray-500 truncate">
                      {item.action}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <Badge variant="neutral">{item.badge}</Badge>
                  <p className="mt-1 text-[10.5px] text-gray-400">
                    {item.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-[#141416] p-5 text-white">
            <p className="text-[10.5px] font-semibold uppercase tracking-wider text-gray-400">
              NEXT UP TODAY
            </p>
            <div className="mt-3 flex items-center gap-3">
              <Avatar name="Kabir Singh" size="md" variant="dark" />
              <div>
                <p className="text-[14px] font-semibold">Kabir Singh</p>
                <p className="text-[12px] text-gray-400">
                  4:00 – 4:30 PM · Video · ₹1,500
                </p>
              </div>
            </div>
            <Link href="/bookings" className="mt-4 block">
              <Button
                fullWidth
                variant="outline"
                className="bg-white text-gray-900 border-white hover:bg-gray-100 font-semibold"
              >
                <Video className="h-4 w-4" />
                Go to call lobby
              </Button>
            </Link>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gray-500" />
              <h3 className="text-[14px] font-semibold text-gray-900">
                Quick shortcuts
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/bookings/availability"
                className="rounded-xl border border-gray-200 p-3 text-[12.5px] font-medium text-gray-800 hover:bg-gray-50"
              >
                Edit weekly hours
              </Link>
              <Link
                href="/brands"
                className="rounded-xl border border-gray-200 p-3 text-[12.5px] font-medium text-gray-800 hover:bg-gray-50"
              >
                3 brand briefs
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

interface Thread {
  id: string;
  name: string;
  role: string;
  unread: boolean;
  messages: Array<{ id: string; sender: "them" | "me"; text: string; time: string }>;
}

const INITIAL_THREADS: Thread[] = [
  {
    id: "t1",
    name: "Priya Sharma",
    role: "Fan · Video call booked",
    unread: true,
    messages: [
      {
        id: "m1",
        sender: "them",
        text: "Hi Aanya! I just booked the Thursday 4 PM slot. Looking forward to chatting about morning routines!",
        time: "2:14 PM",
      },
    ],
  },
  {
    id: "t2",
    name: "Zomato Brand Team",
    role: "Brand · Collab inquiry",
    unread: true,
    messages: [
      {
        id: "m2",
        sender: "them",
        text: "Hey! Loved your recent wellness series. Would you be open to a 2-reel campaign this month?",
        time: "11:40 AM",
      },
    ],
  },
  {
    id: "t3",
    name: "Rohan Mehta",
    role: "Fan · Returning caller",
    unread: false,
    messages: [
      {
        id: "m3",
        sender: "them",
        text: "Thanks for the last session! Sent a follow-up 15 min voice request for Friday.",
        time: "Yesterday",
      },
    ],
  },
];

export function MessagesInbox() {
  const [threads, setThreads] = useState<Thread[]>(INITIAL_THREADS);
  const [activeId, setActiveId] = useState(INITIAL_THREADS[0].id);
  const [draft, setDraft] = useState("");

  const activeThread = threads.find((t) => t.id === activeId) || threads[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const text = draft.trim();
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              unread: false,
              messages: [
                ...t.messages,
                { id: `m-${Date.now()}`, sender: "me", text, time: "Just now" },
              ],
            }
          : t
      )
    );
    setDraft("");
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-8 sm:py-7">
      <header>
        <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
          Messages
        </h1>
        <p className="mt-0.5 text-[13px] text-gray-500">
          Direct messages with fans and brand partners.
        </p>
      </header>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 rounded-2xl border border-gray-200 bg-white overflow-hidden min-h-[520px]">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-gray-200 divide-y divide-gray-100">
          {threads.map((thread) => (
            <button
              key={thread.id}
              type="button"
              onClick={() => {
                setActiveId(thread.id);
                setThreads((prev) =>
                  prev.map((t) =>
                    t.id === thread.id ? { ...t, unread: false } : t
                  )
                );
              }}
              className={cn(
                "w-full flex items-start gap-3 p-4 text-left transition-colors cursor-pointer",
                activeThread.id === thread.id ? "bg-[#f8f9fa]" : "hover:bg-gray-50"
              )}
            >
              <Avatar name={thread.name} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-gray-900 truncate">
                    {thread.name}
                  </p>
                  {thread.unread && (
                    <span className="h-2 w-2 rounded-full bg-gray-900 shrink-0" />
                  )}
                </div>
                <p className="text-[11px] text-gray-500">{thread.role}</p>
                <p className="mt-1 text-[12px] text-gray-600 truncate">
                  {thread.messages[thread.messages.length - 1]?.text}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="md:col-span-8 flex flex-col justify-between">
          <div className="border-b border-gray-100 px-5 py-3.5 flex items-center gap-3">
            <Avatar name={activeThread.name} size="sm" />
            <div>
              <p className="text-[13.5px] font-semibold text-gray-900">
                {activeThread.name}
              </p>
              <p className="text-[11.5px] text-gray-500">{activeThread.role}</p>
            </div>
          </div>

          <div className="flex-1 p-5 space-y-3 overflow-y-auto">
            {activeThread.messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2.5 text-[13px]",
                  msg.sender === "me"
                    ? "ml-auto bg-[#141416] text-white"
                    : "bg-[#f4f4f5] text-gray-800"
                )}
              >
                <p>{msg.text}</p>
                <p
                  className={cn(
                    "mt-1 text-[10px]",
                    msg.sender === "me" ? "text-gray-400" : "text-gray-500"
                  )}
                >
                  {msg.time}
                </p>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="border-t border-gray-100 p-3.5 flex items-center gap-2"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Reply to ${activeThread.name}...`}
              className="flex-1 h-10 rounded-xl border border-gray-200 px-3.5 text-[13px] focus:border-gray-900 focus:outline-none"
            />
            <Button type="submit" variant="primary" disabled={!draft.trim()}>
              <Send className="h-3.5 w-3.5" />
              Send
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function AnalyticsOverview() {
  const [range, setRange] = useState<"7d" | "30d" | "90d">("30d");

  const bars =
    range === "7d"
      ? [45, 62, 54, 78, 86, 70, 92]
      : range === "30d"
      ? [38, 52, 64, 59, 76, 84, 95]
      : [30, 44, 58, 66, 72, 88, 98];

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-8 sm:py-7 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
            Analytics
          </h1>
          <p className="mt-0.5 text-[13px] text-gray-500">
            Storefront visits, booking conversions, and top traffic channels.
          </p>
        </div>
        <div className="inline-flex rounded-xl bg-gray-100 p-1">
          {(["7d", "30d", "90d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-[12px] font-medium cursor-pointer",
                range === r
                  ? "bg-[#141416] text-white"
                  : "text-gray-600 hover:text-gray-900"
              )}
            >
              Last {r}
            </button>
          ))}
        </div>
      </header>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          { label: "Profile views", value: range === "7d" ? "3,120" : "12,480" },
          { label: "Booking page clicks", value: range === "7d" ? "412" : "1,890" },
          { label: "Conversion rate", value: "4.8%" },
          { label: "Avg. call value", value: "₹1,260" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-gray-200 bg-white p-4"
          >
            <p className="text-[11.5px] text-gray-500">{stat.label}</p>
            <p className="mt-1 text-[22px] font-bold text-gray-900">
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-[15px] font-semibold text-gray-900">
            Storefront &amp; booking traffic
          </h2>
          <div className="mt-6 flex items-end justify-between gap-3 h-48 px-2">
            {bars.map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div
                  style={{ height: `${height}%` }}
                  className="w-full max-w-[44px] rounded-t-lg bg-[#141416] transition-all duration-300"
                />
                <span className="text-[11px] text-gray-400">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][idx]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-gray-200 bg-white p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-gray-500" />
            <h2 className="text-[15px] font-semibold text-gray-900">
              Traffic sources
            </h2>
          </div>
          {[
            { name: "Instagram Bio", pct: 64 },
            { name: "YouTube Descriptions", pct: 21 },
            { name: "Direct Link", pct: 15 },
          ].map((src) => (
            <div key={src.name} className="space-y-1.5">
              <div className="flex justify-between text-[12.5px]">
                <span className="font-medium text-gray-800">{src.name}</span>
                <span className="text-gray-500">{src.pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  style={{ width: `${src.pct}%` }}
                  className="h-full rounded-full bg-[#141416]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
