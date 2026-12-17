"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Info,
  MoreHorizontal,
  Phone,
  Sparkles,
  TrendingUp,
  Video,
  X,
} from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { useAppState } from "@/lib/app-state";

interface CallRequest {
  id: string;
  name: string;
  handle: string;
  type: "Video" | "Voice";
  duration: string;
  price: number;
  subtitle: string;
  respondIn: string;
  dateLabel: string;
  timeRange: string;
  conflictNotice?: string;
  message: string;
  fanSince: string;
}

interface UpcomingCall {
  id: string;
  dayLabel: string;
  dayNumber: string;
  isToday?: boolean;
  name: string;
  timeRange: string;
  type: "Video" | "Voice";
  duration: string;
  price: number;
  startsIn: string;
}

type CallWindowState = "standard" | "join-window" | "live";

const INITIAL_REQUESTS: CallRequest[] = [
  {
    id: "req-priya",
    name: "Priya Sharma",
    handle: "@priya.wellness",
    type: "Video",
    duration: "30 min",
    price: 1500,
    subtitle: "First-time booking",
    respondIn: "Respond in 22h",
    dateLabel: "Thu, Oct 8",
    timeRange: "4:00 – 4:30 PM",
    conflictNotice:
      "1 other request for this time · the first one you accept gets the slot",
    message:
      "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
    fanSince: "Fan since Aug 2026",
  },
  {
    id: "req-rohan",
    name: "Rohan Mehta",
    handle: "@rohan.lifts",
    type: "Voice",
    duration: "15 min",
    price: 800,
    subtitle: "Booked 2 calls before",
    respondIn: "Respond in 40h",
    dateLabel: "Fri, Oct 9",
    timeRange: "11:00 – 11:15 AM",
    message:
      "Quick fitness Q&A, following up on your last reel about progressive overload.",
    fanSince: "Fan since May 2026",
  },
];

const INITIAL_UPCOMING: UpcomingCall[] = [
  {
    id: "up-kabir",
    dayLabel: "TODAY",
    dayNumber: "5",
    isToday: true,
    name: "Kabir Singh",
    timeRange: "4:00 – 4:30 PM",
    type: "Video",
    duration: "30 min",
    price: 1500,
    startsIn: "Starts in 2h 15m",
  },
  {
    id: "up-ananya",
    dayLabel: "WED",
    dayNumber: "7",
    name: "Ananya Rao",
    timeRange: "6:00 – 6:15 PM",
    type: "Voice",
    duration: "15 min",
    price: 800,
    startsIn: "Wed, Oct 7",
  },
  {
    id: "up-meera",
    dayLabel: "SAT",
    dayNumber: "10",
    name: "Meera Iyer",
    timeRange: "12:00 – 12:30 PM",
    type: "Video",
    duration: "30 min",
    price: 1500,
    startsIn: "Sat, Oct 10",
  },
];

const DECLINE_REASONS = [
  "I'm not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];

function formatRupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function BookingsDashboard() {
  const { profile, updateProfile } = useAppState();

  const [requests, setRequests] = useState<CallRequest[]>(INITIAL_REQUESTS);
  const [upcoming, setUpcoming] = useState<UpcomingCall[]>(INITIAL_UPCOMING);
  const [lastDeclined, setLastDeclined] = useState<CallRequest | null>(null);
  const [showDeclinedSummary, setShowDeclinedSummary] = useState(false);

  // Side drawer (C23)
  const [selectedRequest, setSelectedRequest] = useState<CallRequest | null>(
    null
  );

  // Decline modal (C36)
  const [declineTarget, setDeclineTarget] = useState<CallRequest | null>(null);
  const [declineReason, setDeclineReason] = useState(DECLINE_REASONS[0]);
  const [declineMessage, setDeclineMessage] = useState("");
  const [sendBookingLink, setSendBookingLink] = useState(true);

  // Upcoming call window state (C1 / C48 / C50) & notification popups (C51 / C51b)
  const [audienceTab, setAudienceTab] = useState<"Fans" | "Brands">("Fans");
  const [callWindow, setCallWindow] = useState<CallWindowState>("standard");
  const [showPopupC51, setShowPopupC51] = useState(false);
  const [showPopupC51b, setShowPopupC51b] = useState(false);

  // More menu (C49)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Toast (C32)
  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    canUndo?: boolean;
  }>({ open: false, message: "" });

  const handleAcceptRequest = (req: CallRequest) => {
    setRequests((prev) => prev.filter((item) => item.id !== req.id));
    setUpcoming((prev) => [
      ...prev,
      {
        id: `up-${req.id}`,
        dayLabel: req.dateLabel.split(",")[0].toUpperCase(),
        dayNumber: req.dateLabel.match(/\d+/)?.[0] || "8",
        name: req.name,
        timeRange: req.timeRange,
        type: req.type,
        duration: req.duration,
        price: req.price,
        startsIn: req.dateLabel,
      },
    ]);
    setSelectedRequest(null);
    setToast({
      open: true,
      message: `Booking accepted · ${req.name} added to Upcoming`,
      canUndo: false,
    });
  };

  const handleConfirmDecline = () => {
    if (!declineTarget) return;
    const declined = declineTarget;
    setRequests((prev) => prev.filter((item) => item.id !== declined.id));
    setLastDeclined(declined);
    setShowDeclinedSummary(true);
    setDeclineTarget(null);
    setSelectedRequest(null);
    setDeclineMessage("");
    setToast({
      open: true,
      message: `Request declined · ${declined.name.split(" ")[0]} is refunded ${formatRupees(declined.price)}`,
      canUndo: true,
    });
  };

  const handleUndoDecline = () => {
    if (!lastDeclined) return;
    setRequests((prev) => [lastDeclined, ...prev]);
    setLastDeclined(null);
    setToast({ open: false, message: "" });
  };

  const handleCancelAllUpcoming = () => {
    setUpcoming([]);
    setOpenMenuId(null);
    setToast({
      open: true,
      message: "All upcoming calls cancelled · Full refunds initiated",
      canUndo: false,
    });
  };

  // First-time intro view: C0 (alt)
  if (profile.isFirstTimeUser) {
    return (
      <div className="mx-auto max-w-[1040px] px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
              Bookings
            </h1>
            <p className="mt-0.5 text-[13px] text-gray-500">
              Get booked for 1:1 calls by fans and brands.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateProfile({ isFirstTimeUser: false })}
          >
            Preview populated dashboard
          </Button>
        </div>

        {/* Hero Dark Card */}
        <section className="mt-6 rounded-2xl bg-[#141416] p-7 sm:p-10 text-white relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-gray-400">
                BOOKINGS · 1:1 CALLS
              </p>
              <h2 className="mt-3 text-[28px] sm:text-[34px] font-bold leading-[1.15] tracking-tight">
                Get paid for your time, and let brands come to you
              </h2>
              <p className="mt-3 text-[13.5px] text-gray-300 leading-relaxed max-w-lg">
                Fans book paid video or voice calls with you. Brands book calls
                to talk collabs. You set the hours and prices — and approve
                every request.
              </p>
              <div className="mt-6">
                <Link href="/bookings/availability">
                  <Button
                    variant="outline"
                    size="md"
                    className="bg-white text-gray-900 border-white hover:bg-gray-100 rounded-xl font-semibold"
                  >
                    Set up bookings
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <p className="mt-4 text-[11.5px] text-gray-400">
                Takes about 3 minutes. Nothing goes live until you share your
                link.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center gap-3">
              <div className="w-full max-w-[290px] rounded-2xl bg-white p-4 text-gray-900 shadow-2xl rotate-[2deg]">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Avatar name="Priya Sharma" size="sm" />
                    <div>
                      <p className="text-[12.5px] font-semibold">Priya Sharma</p>
                      <p className="text-[10.5px] text-gray-500">
                        Video · 30 min · Thu 4:00 PM
                      </p>
                    </div>
                  </div>
                  <span className="text-[12.5px] font-bold">₹1,500</span>
                </div>
                <div className="mt-3.5 grid grid-cols-2 gap-2">
                  <span className="rounded-lg border border-gray-200 py-1.5 text-center text-[11.5px] font-medium text-gray-700">
                    Decline
                  </span>
                  <span className="rounded-lg bg-[#141416] py-1.5 text-center text-[11.5px] font-medium text-white">
                    Accept
                  </span>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] text-gray-200">
                <Sparkles className="h-3 w-3" />
                Nike wants a collab call
              </div>
            </div>
          </div>
        </section>

        {/* Get Started Steps */}
        <section className="mt-7">
          <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.06em] text-gray-400 uppercase">
            <span>GET STARTED · 2 STEPS + 2s OPTIONAL</span>
            <span className="normal-case font-normal text-gray-500">
              0 of 2 done
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 flex flex-col justify-between">
              <div>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-gray-100 text-[11px] font-semibold text-gray-600">
                  1
                </span>
                <h3 className="mt-3 text-[15px] font-semibold text-gray-900">
                  Set your hours &amp; prices
                </h3>
                <p className="mt-1 text-[12.5px] text-gray-500">
                  Pick when people can book you and what each call costs — all
                  on one page.
                </p>
              </div>
              <div className="mt-4">
                <Link href="/bookings/availability">
                  <Button variant="primary" size="sm">
                    <Calendar className="h-3.5 w-3.5" />
                    Set hours &amp; prices
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-gray-100 text-[11px] font-semibold text-gray-600">
                2
              </span>
              <div className="mt-3 flex items-center gap-2">
                <h3 className="text-[15px] font-semibold text-gray-900">
                  Let AI take brand calls
                </h3>
                <Badge variant="neutral">Optional</Badge>
              </div>
              <p className="mt-1 text-[12.5px] text-gray-500">
                Your AI agent talks in your voice, finds out budget and
                timeline, and sends you a summary.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1140px] px-4 py-6 sm:px-8 sm:py-7 relative">
      {/* C51 Floating Call Notification */}
      {showPopupC51 && (
        <div
          role="alert"
          className="fixed top-5 right-5 z-40 w-[330px] rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl animate-in fade-in slide-in-from-top-2"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Avatar name="Kabir Singh" size="sm" />
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase">
                  STARTS IN 10 MIN
                </p>
                <p className="text-[13px] font-semibold text-gray-900">
                  Your call with Kabir is coming up
                </p>
                <p className="text-[11.5px] text-gray-500">
                  Kabir Singh · Video · 30 min
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPopupC51(false)}
              aria-label="Dismiss notification"
              className="text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowPopupC51(false)}
            >
              Remind me in 5 min
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setShowPopupC51(false);
                setCallWindow("join-window");
              }}
            >
              <Video className="h-3.5 w-3.5" />
              Open lobby
            </Button>
          </div>
        </div>
      )}

      {/* C51b Floating Call Started Notification */}
      {showPopupC51b && (
        <div
          role="alert"
          className="fixed top-5 right-5 z-40 w-[330px] rounded-2xl border border-red-200 bg-white p-4 shadow-2xl animate-in fade-in slide-in-from-top-2"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Avatar name="Kabir Singh" size="sm" />
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-red-600 uppercase">
                  • LIVE NOW · STARTED 2 MIN AGO
                </p>
                <p className="text-[13px] font-semibold text-gray-900">
                  Kabir is waiting in the call
                </p>
                <p className="text-[11.5px] text-gray-500">
                  Kabir Singh · Video · 30 min
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPopupC51b(false)}
              aria-label="Dismiss live call notification"
              className="text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-3.5 flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => setShowPopupC51b(false)}
            >
              Dismiss
            </Button>
            <Button
              variant="danger"
              size="sm"
              className="flex-1"
              onClick={() => {
                setShowPopupC51b(false);
                setCallWindow("live");
                setToast({
                  open: true,
                  message: "Connected to live call with Kabir Singh",
                });
              }}
            >
              <Video className="h-3.5 w-3.5" />
              Join now
            </Button>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
            Bookings
          </h1>
          <p className="mt-0.5 text-[13px] text-gray-500">
            Manage 1:1 call requests from fans and brands, and your upcoming
            calls.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/bookings/availability">
            <Button variant="outline" size="md">
              <Calendar className="h-4 w-4 text-gray-600" />
              Manage availability &amp; Pricing
            </Button>
          </Link>
          <Button
            variant="primary"
            size="md"
            onClick={() =>
              setToast({
                open: true,
                message: "Brand call invite link copied to clipboard",
              })
            }
          >
            <Sparkles className="h-4 w-4" />
            Schedule a brand call
          </Button>
        </div>
      </header>

      {/* Interactive Figma State Switcher (for testing C0/C1/C48/C50/C51/C51b) */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[11px]">
        <span className="text-gray-400 mr-1">Call window state:</span>
        {(
          [
            { id: "standard", label: "Standard (2h 15m)" },
            { id: "join-window", label: "Join window (10m)" },
            { id: "live", label: "Live now" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCallWindow(item.id)}
            className={cn(
              "rounded-full px-2.5 py-1 font-medium transition-colors cursor-pointer",
              callWindow === item.id
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setShowPopupC51b(false);
            setShowPopupC51((prev) => !prev);
          }}
          className="rounded-full bg-gray-100 px-2.5 py-1 font-medium text-gray-600 hover:bg-gray-200 cursor-pointer"
        >
          {showPopupC51 ? "Hide 10m popup" : "Trigger 10m popup"}
        </button>
        <button
          type="button"
          onClick={() => {
            setShowPopupC51(false);
            setShowPopupC51b((prev) => !prev);
          }}
          className="rounded-full bg-gray-100 px-2.5 py-1 font-medium text-gray-600 hover:bg-gray-200 cursor-pointer"
        >
          {showPopupC51b ? "Hide live popup" : "Trigger live popup"}
        </button>
        <button
          type="button"
          onClick={() => updateProfile({ isFirstTimeUser: true })}
          className="rounded-full bg-gray-100 px-2.5 py-1 font-medium text-gray-600 hover:bg-gray-200 cursor-pointer"
        >
          First-time intro
        </button>
      </div>

      {/* KPI Row */}
      <section
        aria-label="Booking metrics"
        className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5"
      >
        {[
          "Total live streams",
          "Total video calls",
          "Total audio calls",
          "Total bookings",
        ].map((title) => (
          <div
            key={title}
            className="rounded-2xl border border-gray-200/80 bg-[#fafafa] p-3.5"
          >
            <div className="rounded-xl bg-[#f3f4f6] px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-[11.5px] font-medium text-gray-500">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                {title}
              </p>
              <p className="mt-1 text-[20px] font-bold tracking-tight text-gray-900">
                1,000
              </p>
            </div>
            <p className="mt-2.5 flex items-center gap-1 px-1 text-[11.5px] font-medium text-emerald-700">
              <TrendingUp className="h-3.5 w-3.5" />
              +12 <span className="text-gray-500 font-normal">from last week</span>
            </p>
          </div>
        ))}
      </section>

      {/* Main Content + Right Rail */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter bookings by audience"
              className="inline-flex items-center rounded-xl bg-gray-100 p-1"
            >
              {(["Brands", "Fans"] as const).map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={audienceTab === tab}
                  onClick={() => setAudienceTab(tab)}
                  className={cn(
                    "rounded-lg px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer",
                    audienceTab === tab
                      ? "bg-[#141416] text-white shadow-2xs"
                      : "text-gray-600 hover:text-gray-900"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setToast({ open: true, message: "Viewing past calls archive" })
              }
              className="inline-flex items-center gap-1 text-[12px] font-medium text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              Past calls
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* NEEDS YOUR RESPONSE */}
          <section aria-labelledby="needs-response-heading">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2
                  id="needs-response-heading"
                  className="text-[11px] font-semibold tracking-[0.06em] text-gray-500 uppercase"
                >
                  NEEDS YOUR RESPONSE
                </h2>
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded bg-gray-100 px-1.5 text-[10.5px] font-semibold text-gray-700">
                  {requests.length}
                </span>
              </div>
              <p className="text-[11px] text-gray-400">
                Unanswered requests expire after 48h, or 2h before the call
              </p>
            </div>

            <div className="mt-3 space-y-3">
              {requests.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-200 p-6 text-center text-[13px] text-gray-500">
                  All caught up — no pending call requests right now.
                </div>
              ) : (
                requests.map((req) => (
                  <article
                    key={req.id}
                    className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <Avatar name={req.name} size="md" />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-[14px] font-semibold text-gray-900">
                              {req.name}
                            </h3>
                            <span className="inline-flex items-center gap-1 text-[11.5px] text-gray-500">
                              {req.type === "Video" ? (
                                <Video className="h-3 w-3" />
                              ) : (
                                <Phone className="h-3 w-3" />
                              )}
                              {req.type} · {req.duration}
                            </span>
                          </div>
                          <p className="text-[11.5px] text-gray-500">
                            {req.handle} · {req.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-[14px] font-semibold text-gray-900">
                          {formatRupees(req.price)}
                        </p>
                        <Badge variant="amber" className="mt-1">
                          <Clock className="h-2.5 w-2.5" />
                          {req.respondIn}
                        </Badge>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5 text-[12px] font-medium text-gray-700">
                      <Calendar className="h-3.5 w-3.5 text-gray-400" />
                      <span>
                        {req.dateLabel} · {req.timeRange}
                      </span>
                    </div>

                    {req.conflictNotice && (
                      <div className="mt-2.5 flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-3 py-2 text-[11.5px] text-gray-600">
                        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                        <span>{req.conflictNotice}</span>
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedRequest(req)}
                        className="inline-flex items-center gap-1 text-[12.5px] font-medium text-gray-700 hover:text-gray-900 cursor-pointer"
                      >
                        View details
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setDeclineTarget(req)}
                        >
                          Decline
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleAcceptRequest(req)}
                        >
                          Accept
                        </Button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>

          {/* UPCOMING */}
          <section aria-labelledby="upcoming-heading">
            <div className="flex items-center gap-2">
              <h2
                id="upcoming-heading"
                className="text-[11px] font-semibold tracking-[0.06em] text-gray-500 uppercase"
              >
                UPCOMING
              </h2>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded bg-gray-100 px-1.5 text-[10.5px] font-semibold text-gray-700">
                {upcoming.length}
              </span>
            </div>

            <div className="mt-3 rounded-2xl border border-gray-200 bg-white divide-y divide-gray-100">
              {upcoming.length === 0 ? (
                <div className="p-6 text-center text-[13px] text-gray-500">
                  No upcoming calls scheduled.
                </div>
              ) : (
                upcoming.map((call) => (
                  <div
                    key={call.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={cn(
                          "flex h-11 w-10 flex-col items-center justify-center rounded-xl text-center shrink-0",
                          call.isToday
                            ? "bg-[#141416] text-white"
                            : "bg-gray-100 text-gray-800"
                        )}
                      >
                        <span className="text-[8.5px] font-semibold uppercase tracking-wider opacity-80">
                          {call.dayLabel}
                        </span>
                        <span className="text-[14px] font-bold leading-none mt-0.5">
                          {call.dayNumber}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Avatar name={call.name} size="sm" />
                        <div>
                          <p className="text-[13.5px] font-semibold text-gray-900">
                            {call.name}
                          </p>
                          <p className="text-[11.5px] text-gray-500">
                            {call.timeRange} · {call.type} · {call.duration} ·{" "}
                            {formatRupees(call.price)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 relative">
                      {call.isToday ? (
                        callWindow === "standard" ? (
                          <span className="inline-flex items-center gap-1 text-[11.5px] text-gray-500">
                            <Clock className="h-3 w-3" />
                            {call.startsIn}
                          </span>
                        ) : callWindow === "join-window" ? (
                          <>
                            <Badge variant="green">Starts in 8 min</Badge>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() =>
                                setToast({
                                  open: true,
                                  message: "Joined video lobby with Kabir Singh",
                                })
                              }
                            >
                              <Video className="h-3.5 w-3.5" />
                              Join
                            </Button>
                          </>
                        ) : (
                          <>
                            <Badge variant="red">• Live</Badge>
                            <Button
                              variant="danger"
                              size="sm"
                              onClick={() =>
                                setToast({
                                  open: true,
                                  message: "Connected to live call with Kabir Singh",
                                })
                              }
                            >
                              <Video className="h-3.5 w-3.5" />
                              Join now
                            </Button>
                          </>
                        )
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setToast({
                              open: true,
                              message: `Viewing details for ${call.name}`,
                            })
                          }
                        >
                          Details
                        </Button>
                      )}

                      <button
                        type="button"
                        aria-label={`More actions for ${call.name}`}
                        onClick={() =>
                          setOpenMenuId((prev) =>
                            prev === call.id ? null : call.id
                          )
                        }
                        className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 cursor-pointer"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>

                      {openMenuId === call.id && (
                        <div className="absolute right-0 top-9 z-20 w-44 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg text-[12px]">
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              setToast({
                                open: true,
                                message: `Reschedule link sent to ${call.name}`,
                              });
                            }}
                            className="w-full rounded-lg px-2.5 py-2 text-left text-gray-700 hover:bg-gray-100 cursor-pointer"
                          >
                            Send reschedule link
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setUpcoming((prev) =>
                                prev.filter((item) => item.id !== call.id)
                              );
                              setOpenMenuId(null);
                              setToast({
                                open: true,
                                message: `Call with ${call.name} cancelled`,
                              });
                            }}
                            className="w-full rounded-lg px-2.5 py-2 text-left text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            Cancel this call
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {openMenuId && upcoming.length > 0 && (
              <div className="mt-4 flex justify-center">
                <Button
                  variant="danger"
                  size="md"
                  onClick={handleCancelAllUpcoming}
                >
                  Cancel all upcoming calls
                </Button>
              </div>
            )}
          </section>
        </div>

        {/* Right Rail */}
        <aside className="lg:col-span-4 space-y-4">
          {showDeclinedSummary && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-3.5">
                  <p className="text-[11px] text-gray-500">Needs your response</p>
                  <p className="mt-1 text-[22px] font-bold text-gray-900">
                    0{requests.length}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-gray-400">
                    2 from fans · 2 from brands
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-3.5">
                  <p className="text-[11px] text-gray-500">Upcoming this week</p>
                  <p className="mt-1 text-[22px] font-bold text-gray-900">05</p>
                  <p className="mt-0.5 text-[10.5px] text-gray-400">
                    Next: Today, 4:00 PM
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-3.5">
                <p className="text-[11px] text-gray-500">
                  Earned from calls · Oct
                </p>
                <p className="mt-1 text-[20px] font-bold text-gray-900">
                  ₹24,300
                </p>
                <p className="mt-0.5 text-[10.5px] text-emerald-700 font-medium">
                  +18% vs September
                </p>
              </div>
            </div>
          )}

          {/* Dark Next Call Card */}
          <div className="rounded-2xl bg-[#141416] p-4 text-white shadow-sm">
            <div className="flex items-center justify-between text-[11px]">
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 font-medium",
                  callWindow === "live"
                    ? "bg-red-500/20 text-red-300"
                    : "bg-white/10 text-gray-200"
                )}
              >
                {callWindow === "live" ? "Live now" : "Next call"}
              </span>
              <span className="text-gray-400">
                {callWindow === "standard"
                  ? "in 2h 15m"
                  : callWindow === "join-window"
                  ? "in 8 min"
                  : "Started 2 min ago"}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <Avatar name="Kabir Singh" size="md" variant="dark" />
              <div>
                <p className="text-[14px] font-semibold">Kabir Singh</p>
                <p className="text-[11.5px] text-gray-400">
                  Today · 4:00 PM · Video · 30 min
                </p>
              </div>
            </div>

            <div className="mt-4">
              {callWindow === "standard" ? (
                <div className="rounded-xl bg-white/10 py-2.5 text-center text-[12.5px] font-medium text-gray-200">
                  Opens at 3:50 PM
                </div>
              ) : callWindow === "join-window" ? (
                <Button
                  fullWidth
                  variant="outline"
                  className="bg-white text-gray-900 border-white hover:bg-gray-100 rounded-xl font-semibold"
                  onClick={() =>
                    setToast({
                      open: true,
                      message: "Joined video lobby with Kabir Singh",
                    })
                  }
                >
                  Join call
                </Button>
              ) : (
                <Button
                  fullWidth
                  variant="danger"
                  className="rounded-xl font-semibold"
                  onClick={() =>
                    setToast({
                      open: true,
                      message: "Connected to live call with Kabir Singh",
                    })
                  }
                >
                  Join now
                </Button>
              )}
            </div>

            <p className="mt-2.5 text-[11px] text-gray-400">
              {callWindow === "standard"
                ? "You can join 10 minutes before the call."
                : callWindow === "join-window"
                ? "Check your camera and mic in the lobby before Kabir joins."
                : "Kabir is waiting for you."}
            </p>
          </div>

          {/* AI Agent Summary */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4">
            <div className="flex items-start gap-2.5">
              <Sparkles className="h-4 w-4 text-gray-500 mt-0.5 shrink-0" />
              <p className="text-[12px] text-gray-700 leading-snug">
                Your AI agent spoke with 2 brands —{" "}
                <span className="font-medium text-gray-900">
                  Zomato and Lenskart
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setToast({
                  open: true,
                  message: "AI agent brand summaries: Zomato & Lenskart",
                })
              }
              className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-gray-900 hover:underline shrink-0 cursor-pointer"
            >
              View all
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Your Booking Link Card (C36) */}
          <div className="rounded-2xl border border-gray-200 bg-white p-4">
            <h3 className="text-[13.5px] font-semibold text-gray-900">
              Your booking link
            </h3>
            <p className="mt-1 text-[11.5px] text-gray-500 leading-relaxed">
              One link for everyone — bio, stories, emails, media kit. Fans and
              brands book from the same hours and tell us who they are when
              booking.
            </p>
            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#f4f4f5] px-3 py-2">
              <span className="truncate text-[12px] font-medium text-gray-800">
                creator.link/aisha
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard?.writeText("https://creator.link/aisha");
                  setToast({
                    open: true,
                    message: "Booking link copied to clipboard",
                  });
                }}
              >
                Copy
              </Button>
            </div>
            <Link
              href="/onboarding/website"
              className="mt-2.5 inline-flex items-center gap-1 text-[11.5px] font-medium text-gray-600 hover:text-gray-900"
            >
              <ArrowUpRight className="h-3 w-3" />
              Preview booking page
            </Link>
          </div>
        </aside>
      </div>

      {/* C23: Fan Request Details Side Panel */}
      <Drawer
        open={Boolean(selectedRequest)}
        onClose={() => setSelectedRequest(null)}
        title={selectedRequest?.name}
        footer={
          selectedRequest && (
            <>
              <Button
                variant="outline"
                className="text-red-600 border-red-200 hover:bg-red-50"
                onClick={() => setDeclineTarget(selectedRequest)}
              >
                Decline
              </Button>
              <Button
                variant="primary"
                onClick={() => handleAcceptRequest(selectedRequest)}
              >
                Accept
              </Button>
            </>
          )
        }
      >
        {selectedRequest && (
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <Avatar name={selectedRequest.name} size="lg" />
              <div>
                <h2 className="text-[16px] font-semibold text-gray-900">
                  {selectedRequest.name}
                </h2>
                <p className="text-[12px] text-gray-500">
                  {selectedRequest.handle} · {selectedRequest.fanSince}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <Badge variant="neutral">{selectedRequest.subtitle}</Badge>
                  <Badge variant="amber">
                    <Clock className="h-2.5 w-2.5" />
                    {selectedRequest.respondIn}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t border-gray-100 pt-4 text-[13px]">
              <div className="flex items-start gap-3">
                <Video className="h-4 w-4 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] text-gray-400">Call</p>
                  <p className="font-semibold text-gray-900">
                    {selectedRequest.type} call · {selectedRequest.duration}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="h-4 w-4 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] text-gray-400">When</p>
                  <p className="font-semibold text-gray-900">
                    {selectedRequest.dateLabel} · {selectedRequest.timeRange} IST
                  </p>
                  {selectedRequest.conflictNotice && (
                    <p className="mt-0.5 text-[11.5px] text-gray-500">
                      {selectedRequest.conflictNotice}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="h-4 w-4 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] text-gray-400">Payment</p>
                  <p className="font-semibold text-gray-900">
                    {formatRupees(selectedRequest.price)} paid
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-gray-500">
                    Held safely until you accept. Refunded to{" "}
                    {selectedRequest.name.split(" ")[0]} automatically if you
                    decline.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#f4f4f5] p-3.5">
              <p className="text-[11px] text-gray-500">
                Message from {selectedRequest.name.split(" ")[0]}
              </p>
              <p className="mt-1 text-[12.5px] text-gray-800 leading-relaxed">
                &ldquo;{selectedRequest.message}&rdquo;
              </p>
            </div>
          </div>
        )}
      </Drawer>

      {/* C36: Decline Request Modal */}
      <Modal
        open={Boolean(declineTarget)}
        onClose={() => setDeclineTarget(null)}
        title={
          declineTarget
            ? `Decline ${declineTarget.name.split(" ")[0]}'s request?`
            : ""
        }
        subtitle={
          declineTarget
            ? `${declineTarget.dateLabel} · ${declineTarget.timeRange} · ${declineTarget.type} · ${declineTarget.duration} · ${formatRupees(declineTarget.price)}`
            : ""
        }
      >
        {declineTarget && (
          <div className="space-y-4">
            <div>
              <p className="text-[12.5px] font-medium text-gray-900">Reason</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DECLINE_REASONS.map((reason) => (
                  <button
                    key={reason}
                    type="button"
                    onClick={() => setDeclineReason(reason)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer",
                      declineReason === reason
                        ? "border-gray-900 bg-[#141416] text-white"
                        : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                    )}
                  >
                    {reason}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="decline-message"
                  className="text-[12.5px] font-medium text-gray-900"
                >
                  Message for {declineTarget.name.split(" ")[0]}{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
              </div>
              <p className="mt-0.5 text-[11px] text-gray-500">
                {declineTarget.name.split(" ")[0]} will see this. A short note on
                why helps.
              </p>
              <div className="mt-2 relative">
                <textarea
                  id="decline-message"
                  rows={3}
                  maxLength={300}
                  value={declineMessage}
                  onChange={(e) => setDeclineMessage(e.target.value)}
                  placeholder={`e.g. "So sorry ${declineTarget.name.split(" ")[0]}, I'm travelling that day — would love to chat another time!"`}
                  className="w-full rounded-xl border border-gray-200 p-3 text-[12.5px] text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
                />
                <span className="absolute bottom-2.5 right-3 text-[10.5px] text-gray-400">
                  {declineMessage.length} / 300
                </span>
              </div>
            </div>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={sendBookingLink}
                onChange={(e) => setSendBookingLink(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-gray-900"
              />
              <span className="text-[12px] text-gray-800">
                <span className="font-medium block">
                  Send my booking link so {declineTarget.name.split(" ")[0]} can
                  pick another time
                </span>
                <span className="text-[11px] text-gray-500">
                  They&apos;ll see your open times for the next 30 days.
                </span>
              </span>
            </label>

            <div className="rounded-xl bg-[#f4f4f5] px-3.5 py-2.5 text-[11.5px] text-gray-600">
              {declineTarget.name.split(" ")[0]} gets her{" "}
              {formatRupees(declineTarget.price)} back automatically. The slot
              opens up for others.
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <Button variant="outline" onClick={() => setDeclineTarget(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleConfirmDecline}>
                Decline request
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* C32: Refund / Action Toast */}
      <Toast
        open={toast.open}
        message={toast.message}
        actionLabel={toast.canUndo ? "Undo" : undefined}
        onAction={toast.canUndo ? handleUndoDecline : undefined}
      />
    </div>
  );
}
