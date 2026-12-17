"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";

type DayName =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

interface TimeSlot {
  id: string;
  start: string;
  end: string;
}

interface DaySchedule {
  enabled: boolean;
  slots: TimeSlot[];
}

interface UnavailableBlock {
  id: string;
  month: string;
  rangeLabel: string;
  note: string;
}

const DAYS: DayName[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const TIME_OPTIONS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
];

const INITIAL_SCHEDULE: Record<DayName, DaySchedule> = {
  Monday: {
    enabled: true,
    slots: [
      { id: "mon-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "mon-2", start: "3:00 PM", end: "6:00 PM" },
    ],
  },
  Tuesday: {
    enabled: true,
    slots: [
      { id: "tue-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "tue-2", start: "2:00 PM", end: "6:00 PM" },
    ],
  },
  Wednesday: {
    enabled: true,
    slots: [{ id: "wed-1", start: "10:00 AM", end: "6:00 PM" }],
  },
  Thursday: {
    enabled: true,
    slots: [
      { id: "thu-1", start: "11:00 AM", end: "1:00 PM" },
      { id: "thu-2", start: "2:00 PM", end: "6:00 PM" },
    ],
  },
  Friday: {
    enabled: true,
    slots: [{ id: "fri-1", start: "10:00 AM", end: "4:00 PM" }],
  },
  Saturday: {
    enabled: true,
    slots: [{ id: "sat-1", start: "11:00 AM", end: "2:00 PM" }],
  },
  Sunday: {
    enabled: false,
    slots: [],
  },
};

export function AvailabilityEditor() {
  const router = useRouter();

  const [timezone, setTimezone] = useState("Asia/Kolkata (IST)");
  const [schedule, setSchedule] =
    useState<Record<DayName, DaySchedule>>(INITIAL_SCHEDULE);
  const [unavailable, setUnavailable] = useState<UnavailableBlock[]>([
    {
      id: "unavail-1",
      month: "OCT",
      rangeLabel: "15–18",
      note: "Travelling",
    },
  ]);

  // Booking rules
  const [breakBetween, setBreakBetween] = useState("15 min");
  const [noticeBefore, setNoticeBefore] = useState("24 hours");
  const [bookUpTo, setBookUpTo] = useState("30 days ahead");

  // Dirty & save state
  const [activeTab, setActiveTab] = useState<"Availability" | "Pricing">(
    "Availability"
  );
  const [pendingTab, setPendingTab] = useState<"Availability" | "Pricing" | null>(
    null
  );
  const [videoPrice, setVideoPrice] = useState("1500");
  const [voicePrice, setVoicePrice] = useState("800");
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);

  // C25: Inline add hours
  const [addingDay, setAddingDay] = useState<DayName | null>(null);
  const [newStart, setNewStart] = useState("7:00 PM");
  const [newEnd, setNewEnd] = useState("9:00 PM");

  // C26: Copy hours popover
  const [copySourceDay, setCopySourceDay] = useState<DayName | null>(null);
  const [copyTargets, setCopyTargets] = useState<Record<DayName, boolean>>({
    Monday: false,
    Tuesday: true,
    Wednesday: true,
    Thursday: true,
    Friday: true,
    Saturday: false,
    Sunday: false,
  });

  // C27: Add unavailable days modal
  const [showUnavailModal, setShowUnavailModal] = useState(false);
  const [selectedDates, setSelectedDates] = useState<number[]>([20, 21, 22]);
  const [unavailNote, setUnavailNote] = useState("Goa shoot");

  // Toast (C40b)
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? "" : curr));
    }, 3500);
  };

  const toggleDay = (day: DayName) => {
    setSchedule((prev) => {
      const curr = prev[day];
      const nextEnabled = !curr.enabled;
      return {
        ...prev,
        [day]: {
          enabled: nextEnabled,
          slots:
            nextEnabled && curr.slots.length === 0
              ? [{ id: `${day}-${Date.now()}`, start: "10:00 AM", end: "4:00 PM" }]
              : curr.slots,
        },
      };
    });
    setIsDirty(true);
  };

  const removeSlot = (day: DayName, slotId: string) => {
    setSchedule((prev) => {
      const nextSlots = prev[day].slots.filter((s) => s.id !== slotId);
      return {
        ...prev,
        [day]: {
          enabled: nextSlots.length > 0 ? prev[day].enabled : false,
          slots: nextSlots,
        },
      };
    });
    setIsDirty(true);
  };

  const confirmAddSlot = (day: DayName) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: {
        enabled: true,
        slots: [
          ...prev[day].slots,
          { id: `${day}-${Date.now()}`, start: newStart, end: newEnd },
        ],
      },
    }));
    setAddingDay(null);
    setIsDirty(true);
  };

  const handleOpenCopy = (day: DayName) => {
    setCopySourceDay(day);
    setCopyTargets({
      Monday: day !== "Monday",
      Tuesday: day !== "Tuesday",
      Wednesday: day !== "Wednesday",
      Thursday: day !== "Thursday",
      Friday: day !== "Friday",
      Saturday: false,
      Sunday: false,
    });
  };

  const handleApplyCopy = () => {
    if (!copySourceDay) return;
    const sourceSlots = schedule[copySourceDay].slots;
    setSchedule((prev) => {
      const updated = { ...prev };
      DAYS.forEach((d) => {
        if (d !== copySourceDay && copyTargets[d]) {
          updated[d] = {
            enabled: sourceSlots.length > 0,
            slots: sourceSlots.map((s, idx) => ({
              ...s,
              id: `${d}-copy-${Date.now()}-${idx}`,
            })),
          };
        }
      });
      return updated;
    });
    setCopySourceDay(null);
    setIsDirty(true);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsDirty(false);
      showToast("Availability saved · Your booked calls stay as they are");
    }, 350);
  };

  const handleBackToBookings = () => {
    if (isDirty) {
      setPendingTab(null);
      setShowUnsavedModal(true);
    } else {
      router.push("/bookings");
    }
  };

  const handleSwitchTab = (tab: "Availability" | "Pricing") => {
    if (tab === activeTab) return;
    if (isDirty) {
      setPendingTab(tab);
      setShowUnsavedModal(true);
    } else {
      setActiveTab(tab);
    }
  };

  const toggleCalendarDay = (day: number) => {
    if (day >= 15 && day <= 18) return; // Already unavailable
    setSelectedDates((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day].sort((a, b) => a - b)
    );
  };

  const handleAddUnavailable = () => {
    if (selectedDates.length === 0) return;
    const sorted = [...selectedDates].sort((a, b) => a - b);
    const rangeLabel =
      sorted.length === 1
        ? `${sorted[0]}`
        : `${sorted[0]}–${sorted[sorted.length - 1]}`;
    setUnavailable((prev) => [
      ...prev,
      {
        id: `unavail-${Date.now()}`,
        month: "OCT",
        rangeLabel,
        note: unavailNote.trim() || "Unavailable",
      },
    ]);
    setShowUnavailModal(false);
    setIsDirty(true);
  };

  const selectedCopyCount = DAYS.filter(
    (d) => d !== copySourceDay && copyTargets[d]
  ).length;

  return (
    <div className="mx-auto max-w-[1140px] px-4 py-6 sm:px-8 sm:py-7 pb-24 relative">
      {/* Back link */}
      <button
        type="button"
        onClick={handleBackToBookings}
        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-gray-500 hover:text-gray-900 cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Bookings
      </button>

      {/* Page Header */}
      <header className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
            Availability &amp; pricing
          </h1>
          <p className="mt-0.5 text-[13px] text-gray-500">
            Set when people can book you, and what your calls cost.
          </p>

          {/* Availability | Pricing Tabs (C41 / C42) */}
          <div
            role="tablist"
            aria-label="Availability and pricing sections"
            className="mt-4 inline-flex items-center gap-1 rounded-xl bg-gray-100 p-1"
          >
            {(["Availability", "Pricing"] as const).map((tab) => (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={activeTab === tab}
                onClick={() => handleSwitchTab(tab)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer",
                  activeTab === tab
                    ? "bg-[#141416] text-white shadow-2xs"
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 h-10 text-[12.5px] text-gray-700">
            <Globe className="h-3.5 w-3.5 text-gray-400" />
            <select
              aria-label="Timezone"
              value={timezone}
              onChange={(e) => {
                setTimezone(e.target.value);
                setIsDirty(true);
              }}
              className="bg-transparent font-medium focus:outline-none cursor-pointer"
            >
              <option>Asia/Kolkata (IST)</option>
              <option>America/New_York (EST)</option>
              <option>Europe/London (GMT)</option>
            </select>
          </div>

          <Button
            variant="primary"
            disabled={!isDirty}
            isLoading={isSaving}
            onClick={handleSave}
          >
            {isSaving ? "Saving…" : "Save availability"}
          </Button>
        </div>
      </header>

      {/* Main 2-Column Grid */}
      {activeTab === "Pricing" ? (
        <section
          aria-label="Call pricing settings"
          className="mt-6 max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs space-y-5"
        >
          <div>
            <h2 className="text-[15px] font-semibold text-gray-900">
              1:1 Call Pricing
            </h2>
            <p className="mt-1 text-[12.5px] text-gray-500">
              Set what fans pay for video and voice calls. Brand calls are
              negotiated separately.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-gray-200 p-4 space-y-2">
              <p className="text-[13px] font-semibold text-gray-900">
                Video call · 30 min
              </p>
              <div className="flex items-center rounded-lg border border-gray-200 px-3 h-10">
                <span className="text-gray-500 mr-1.5 text-[13px]">₹</span>
                <input
                  type="number"
                  aria-label="Video call price"
                  value={videoPrice}
                  onChange={(e) => {
                    setVideoPrice(e.target.value);
                    setIsDirty(true);
                  }}
                  className="w-full text-[13.5px] font-medium text-gray-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 p-4 space-y-2">
              <p className="text-[13px] font-semibold text-gray-900">
                Voice call · 15 min
              </p>
              <div className="flex items-center rounded-lg border border-gray-200 px-3 h-10">
                <span className="text-gray-500 mr-1.5 text-[13px]">₹</span>
                <input
                  type="number"
                  aria-label="Voice call price"
                  value={voicePrice}
                  onChange={(e) => {
                    setVoicePrice(e.target.value);
                    setIsDirty(true);
                  }}
                  className="w-full text-[13.5px] font-medium text-gray-900 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </section>
      ) : (
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Weekly Hours */}
        <section
          aria-labelledby="weekly-hours-heading"
          className="lg:col-span-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xs"
        >
          <h2
            id="weekly-hours-heading"
            className="text-[15px] font-semibold text-gray-900"
          >
            Weekly hours
          </h2>
          <p className="mt-1 text-[12.5px] text-gray-500 leading-relaxed">
            Set when you&apos;re free. Fans and brands book from these hours —
            you approve every request. Brand calls follow your AI agent&apos;s
            hours while it&apos;s on.
          </p>

          <div className="mt-5 divide-y divide-gray-100">
            {DAYS.map((day) => {
              const dayState = schedule[day];
              return (
                <div key={day} className="py-3.5 relative">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-4 min-w-0 flex-1">
                      <label className="flex items-center gap-2.5 w-28 shrink-0 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={dayState.enabled}
                          onChange={() => toggleDay(day)}
                          className="h-4 w-4 rounded border-gray-300 accent-[#141416] cursor-pointer"
                        />
                        <span
                          className={cn(
                            "text-[13px] font-medium",
                            dayState.enabled ? "text-gray-900" : "text-gray-400"
                          )}
                        >
                          {day}
                        </span>
                      </label>

                      {dayState.enabled ? (
                        <div className="flex flex-wrap items-center gap-2">
                          {dayState.slots.map((slot) => (
                            <span
                              key={slot.id}
                              className="group inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-[12px] font-medium text-gray-800"
                            >
                              <span>
                                {slot.start} – {slot.end}
                              </span>
                              <button
                                type="button"
                                aria-label={`Remove ${slot.start} to ${slot.end} on ${day}`}
                                onClick={() => removeSlot(day, slot.id)}
                                className="text-gray-300 hover:text-gray-700 cursor-pointer"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </span>
                          ))}

                          <button
                            type="button"
                            aria-label={`Add hours for ${day}`}
                            onClick={() => {
                              setAddingDay(day);
                              setNewStart("7:00 PM");
                              setNewEnd("9:00 PM");
                            }}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-900 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[12.5px] text-gray-400">
                          Unavailable
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenCopy(day)}
                      className="text-[12px] font-medium text-gray-500 hover:text-gray-900 cursor-pointer"
                    >
                      Copy
                    </button>
                  </div>

                  {/* C25: Inline Add Hours Row */}
                  {addingDay === day && (
                    <div className="mt-2.5 sm:ml-32 flex flex-wrap items-center gap-2">
                      <select
                        aria-label="Start time"
                        value={newStart}
                        onChange={(e) => setNewStart(e.target.value)}
                        className="h-8 rounded-lg border border-gray-300 bg-white px-2.5 text-[12px] font-medium text-gray-900 focus:border-gray-900 focus:outline-none"
                      >
                        {TIME_OPTIONS.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                      <span className="text-gray-400 text-xs">–</span>
                      <select
                        aria-label="End time"
                        value={newEnd}
                        onChange={(e) => setNewEnd(e.target.value)}
                        className="h-8 rounded-lg border border-gray-300 bg-white px-2.5 text-[12px] font-medium text-gray-900 focus:border-gray-900 focus:outline-none"
                      >
                        {TIME_OPTIONS.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        aria-label="Confirm new time slot"
                        onClick={() => confirmAddSlot(day)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#141416] text-white hover:bg-gray-800 cursor-pointer"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Cancel new time slot"
                        onClick={() => setAddingDay(null)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  {/* C26: Copy Hours Popover */}
                  {copySourceDay === day && (
                    <div className="absolute right-0 top-12 z-30 w-64 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl">
                      <p className="text-[12.5px] font-semibold text-gray-900">
                        Copy {day}&apos;s hours to
                      </p>
                      <p className="mt-0.5 text-[11px] text-gray-500 truncate">
                        {dayState.slots
                          .map((s) => `${s.start} – ${s.end}`)
                          .join(", ") || "Unavailable"}
                      </p>

                      <div className="mt-3 space-y-2">
                        {DAYS.filter((d) => d !== day).map((targetDay) => (
                          <label
                            key={targetDay}
                            className="flex items-center justify-between text-[12.5px] text-gray-800 cursor-pointer"
                          >
                            <span className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={copyTargets[targetDay]}
                                onChange={(e) =>
                                  setCopyTargets((prev) => ({
                                    ...prev,
                                    [targetDay]: e.target.checked,
                                  }))
                                }
                                className="h-3.5 w-3.5 rounded accent-[#141416]"
                              />
                              <span>{targetDay}</span>
                            </span>
                            {!schedule[targetDay].enabled && (
                              <span className="text-[10.5px] text-gray-400">
                                Turns it on
                              </span>
                            )}
                          </label>
                        ))}
                      </div>

                      <p className="mt-3 text-[10.5px] text-gray-400">
                        Replaces the hours on the days you pick.
                      </p>

                      <div className="mt-3 flex items-center justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCopySourceDay(null)}
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          disabled={selectedCopyCount === 0}
                          onClick={handleApplyCopy}
                        >
                          Copy to {selectedCopyCount} days
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#f4f4f5] p-3.5 text-[11.5px] text-gray-600 leading-relaxed">
            <ShieldCheck className="h-4 w-4 text-gray-400 mt-0.5 shrink-0" />
            <p>
              Changes to your hours only apply to new bookings — calls already
              booked won&apos;t change. Every request needs your approval, and
              unanswered requests expire after 48h or 2h before the call.
            </p>
          </div>
        </section>

        {/* Right Column */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Unavailable Days */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
            <h2 className="text-[14.5px] font-semibold text-gray-900">
              Unavailable days
            </h2>
            <p className="mt-1 text-[12px] text-gray-500">
              No one can book you on these days. If your AI agent is on, it
              still takes brand calls.
            </p>

            <div className="mt-3.5 space-y-2">
              {unavailable.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-gray-200 bg-[#fafafa] px-3 py-2.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-center leading-tight">
                      <span className="block text-[9px] font-semibold text-gray-400 uppercase">
                        {item.month}
                      </span>
                      <span className="block text-[12.5px] font-bold text-gray-900">
                        {item.rangeLabel}
                      </span>
                    </div>
                    <div>
                      <p className="text-[12.5px] font-semibold text-gray-900">
                        {item.note}
                      </p>
                      <p className="text-[11px] text-gray-500">
                        Unavailable all day
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.note}`}
                    onClick={() => {
                      setUnavailable((prev) =>
                        prev.filter((u) => u.id !== item.id)
                      );
                      setIsDirty(true);
                    }}
                    className="rounded p-1 text-gray-400 hover:bg-gray-200/60 hover:text-gray-700 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              fullWidth
              className="mt-3"
              onClick={() => setShowUnavailModal(true)}
            >
              Add unavailable days
            </Button>
          </section>

          {/* Booking Rules */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
            <h2 className="text-[14.5px] font-semibold text-gray-900">
              Booking rules
            </h2>
            <p className="mt-0.5 text-[11.5px] text-gray-500">
              Recommended settings — most creators keep these.
            </p>

            <div className="mt-4 space-y-3 text-[12.5px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-700">Break between calls</span>
                <select
                  aria-label="Break between calls"
                  value={breakBetween}
                  onChange={(e) => {
                    setBreakBetween(e.target.value);
                    setIsDirty(true);
                  }}
                  className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-[12px] font-medium text-gray-900"
                >
                  <option>15 min</option>
                  <option>30 min</option>
                  <option>No break</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-700">Notice before a booking</span>
                <select
                  aria-label="Notice before a booking"
                  value={noticeBefore}
                  onChange={(e) => {
                    setNoticeBefore(e.target.value);
                    setIsDirty(true);
                  }}
                  className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-[12px] font-medium text-gray-900"
                >
                  <option>24 hours</option>
                  <option>12 hours</option>
                  <option>48 hours</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-700">Book up to</span>
                <select
                  aria-label="Book up to"
                  value={bookUpTo}
                  onChange={(e) => {
                    setBookUpTo(e.target.value);
                    setIsDirty(true);
                  }}
                  className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-[12px] font-medium text-gray-900"
                >
                  <option>30 days ahead</option>
                  <option>14 days ahead</option>
                  <option>60 days ahead</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setBreakBetween("15 min");
                setNoticeBefore("24 hours");
                setBookUpTo("30 days ahead");
                setIsDirty(true);
              }}
              className="mt-4 text-[11.5px] font-semibold text-gray-900 hover:underline cursor-pointer"
            >
              Reset to recommended
            </button>
          </section>

          {/* Barter Collaborations */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
            <h2 className="text-[14.5px] font-semibold text-gray-900">
              Barter collaborations
            </h2>
            <p className="mt-1 text-[12px] text-gray-500">
              Whether brands can offer you a product-exchange deal instead of a
              paid one — based on your Instagram follower count.
            </p>
            <p className="mt-2.5 text-[12px] font-semibold text-gray-900">
              • Available to you — under 10,000 Instagram followers
            </p>
            <p className="mt-1.5 text-[11.5px] text-gray-500">
              AI never takes a barter call, even if your AI agent is on.
              You&apos;ll handle those yourself.
            </p>
          </section>
        </aside>
      </div>
      )}

      {/* Bottom-Right Floating Booking Link Pill */}
      <div className="fixed bottom-5 right-5 z-30 hidden sm:flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-3.5 py-2.5 shadow-lg">
        <div className="flex items-center gap-2 text-[12px]">
          <Globe className="h-4 w-4 text-gray-400" />
          <div>
            <p className="text-[10px] text-gray-400 leading-none">
              Your booking page
            </p>
            <p className="font-semibold text-gray-900 mt-0.5">
              creator.link/aisha
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            navigator.clipboard?.writeText("https://creator.link/aisha");
            showToast("Booking link copied to clipboard");
          }}
        >
          Copy
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={() => router.push("/onboarding/website")}
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
          Open
        </Button>
      </div>

      {/* C27: Add Unavailable Days Modal */}
      <Modal
        open={showUnavailModal}
        onClose={() => setShowUnavailModal(false)}
        title="Add unavailable days"
        subtitle="Pick the days you're not available. No one can book you on these days."
        maxWidthClass="max-w-[440px]"
      >
        <div className="space-y-4">
          <div className="rounded-xl border border-gray-200 p-3.5">
            <div className="flex items-center justify-between text-[13px] font-semibold text-gray-900">
              <ChevronLeft className="h-4 w-4 text-gray-400" />
              <span>October 2026</span>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </div>

            <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] text-gray-400">
              {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>

            <div className="mt-1.5 grid grid-cols-7 gap-1 text-center text-[12px]">
              {/* Oct 1, 2026 starts on Thursday -> 3 empty cells */}
              <span />
              <span />
              <span />
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                const isAlready = day >= 15 && day <= 18;
                const isSelected = selectedDates.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    disabled={isAlready}
                    onClick={() => toggleCalendarDay(day)}
                    className={cn(
                      "h-8 rounded-lg font-medium transition-colors",
                      isAlready
                        ? "text-gray-300 cursor-not-allowed line-through"
                        : isSelected
                        ? "bg-[#141416] text-white cursor-pointer"
                        : "text-gray-800 hover:bg-gray-100 cursor-pointer"
                    )}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <p className="mt-2.5 text-[10.5px] text-gray-400">
              Oct 15–18 is already unavailable (Travelling)
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-3 py-2 text-[12px] font-medium text-gray-800">
            <Calendar className="h-3.5 w-3.5 text-gray-500" />
            <span>
              {selectedDates.length > 0
                ? `Oct ${selectedDates[0]} – Oct ${selectedDates[selectedDates.length - 1]} · ${selectedDates.length} days unavailable`
                : "Select dates above"}
            </span>
          </div>

          <div>
            <label
              htmlFor="unavail-note"
              className="block text-[12px] font-medium text-gray-900"
            >
              Note for yourself{" "}
              <span className="font-normal text-gray-400">(optional)</span>
            </label>
            <input
              id="unavail-note"
              type="text"
              value={unavailNote}
              onChange={(e) => setUnavailNote(e.target.value)}
              placeholder="e.g. Travelling, Goa shoot"
              className="mt-1.5 h-10 w-full rounded-lg border border-gray-200 px-3 text-[13px] text-gray-900 focus:border-gray-900 focus:outline-none"
            />
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200/70 p-3.5 text-[11.5px] text-amber-900 space-y-1">
            <p className="flex items-center gap-1.5 font-semibold">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />2 booked
              calls fall on these days
            </p>
            <p>
              <strong>Ananya Rao</strong> · Wed, Oct 21 · 6:00 PM · Voice
            </p>
            <p>
              <strong>Mamaearth</strong> · Thu, Oct 22 · 2:00 PM · Video
            </p>
            <p className="pt-1 text-amber-800/80">
              These calls stay booked. If you can&apos;t make one, cancel it
              from Upcoming — they&apos;ll get your booking link to pick another
              time.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setShowUnavailModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={selectedDates.length === 0}
              onClick={handleAddUnavailable}
            >
              Add unavailable days
            </Button>
          </div>
        </div>
      </Modal>

      {/* C41 / C42: Unsaved Changes Modal */}
      <Modal
        open={showUnsavedModal}
        onClose={() => {
          setShowUnsavedModal(false);
          setPendingTab(null);
        }}
        title="Save changes to availability?"
        subtitle={
          pendingTab
            ? `You changed your ${activeTab.toLowerCase()}. Save before switching to ${pendingTab}?`
            : "You changed your weekly hours. If you leave now, these changes won't be saved."
        }
        hideCloseButton
        maxWidthClass="max-w-[380px]"
      >
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <Button
              variant="outline"
              onClick={() => {
                setIsDirty(false);
                setShowUnsavedModal(false);
                if (pendingTab) {
                  setActiveTab(pendingTab);
                  setPendingTab(null);
                } else {
                  router.push("/bookings");
                }
              }}
            >
              Discard
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setIsDirty(false);
                setShowUnsavedModal(false);
                if (pendingTab) {
                  setActiveTab(pendingTab);
                  setPendingTab(null);
                  showToast("Availability saved · Your booked calls stay as they are");
                } else {
                  router.push("/bookings");
                }
              }}
            >
              {pendingTab ? "Save & switch" : "Save and leave"}
            </Button>
          </div>
          <button
            type="button"
            onClick={() => {
              setShowUnsavedModal(false);
              setPendingTab(null);
            }}
            className="w-full py-1.5 text-center text-[12.5px] font-semibold text-gray-800 hover:underline cursor-pointer"
          >
            Keep editing
          </button>
        </div>
      </Modal>

      <Toast open={Boolean(toastMessage)} message={toastMessage} />
    </div>
  );
}
