"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  CreditCard,
  Image as ImageIcon,
  Link2,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import {
  type AccentTheme,
  type FontChoice,
  useAppState,
} from "@/lib/app-state";

const ACCENT_OPTIONS: Array<{
  id: AccentTheme;
  label: string;
  hex: string;
}> = [
  { id: "purple", label: "Purple", hex: "#5b3df5" },
  { id: "charcoal", label: "Charcoal", hex: "#111111" },
  { id: "orange", label: "Orange", hex: "#ea580c" },
  { id: "red", label: "Red", hex: "#dc2626" },
];

const FONT_OPTIONS: Array<{
  id: FontChoice;
  className: string;
}> = [
  { id: "Geist", className: "font-sans" },
  { id: "Figtree", className: "font-[family-name:var(--font-figtree)]" },
  { id: "DM Sans", className: "font-[family-name:var(--font-dm-sans)]" },
  { id: "Urbanist", className: "font-[family-name:var(--font-urbanist)]" },
];

export function WebsiteCustomizer() {
  const router = useRouter();
  const { profile, updateProfile } = useAppState();
  const [feedTab, setFeedTab] = useState<"All" | "Members Only" | "Public">(
    "All"
  );

  const selectedAccent =
    ACCENT_OPTIONS.find((c) => c.id === profile.accent) || ACCENT_OPTIONS[0];
  const selectedFont =
    FONT_OPTIONS.find((f) => f.id === profile.font) || FONT_OPTIONS[0];

  const displayName =
    `${profile.firstName} ${profile.lastName}`.trim() || "Maya Chen";
  const displayHandle = profile.username || "aanya";

  const goToDashboard = (firstTime: boolean) => {
    updateProfile({ isFirstTimeUser: firstTime });
    router.push("/bookings");
  };

  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1120px]">
        <header className="text-center">
          <h1 className="text-[26px] sm:text-[28px] font-bold tracking-tight text-gray-900">
            Here&apos;s your website
          </h1>
          <p className="mt-1.5 text-[13.5px] text-gray-500">
            Preview and customize the look — you can always change this later.
          </p>
        </header>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Live Browser Preview */}
          <section
            aria-label="Live creator website preview"
            className={cn(
              "lg:col-span-7 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden",
              selectedFont.className
            )}
          >
            {/* Browser chrome */}
            <div className="flex items-center gap-3 border-b border-gray-100 bg-[#fafafa] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
              </div>
              <div className="rounded-full bg-white border border-gray-200 px-3 py-0.5 text-[11px] text-gray-500 font-medium">
                creators.app/{displayHandle}
              </div>
            </div>

            {/* Preview Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-2.5 text-[11px]">
              <div className="flex items-center gap-4">
                <span className="font-semibold text-gray-900 border-b-2 border-gray-900 pb-1">
                  Home
                </span>
                <span className="text-gray-400 pb-1">Exclusive</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600 font-medium">Log In</span>
                <span
                  style={{ backgroundColor: selectedAccent.hex }}
                  className="rounded-md px-2.5 py-1 text-[10.5px] font-medium text-white transition-colors"
                >
                  Join
                </span>
                <Send className="h-3 w-3 text-gray-400" />
              </div>
            </div>

            {/* Preview Body */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-4 sm:p-5 bg-[#fcfcfd]">
              {/* Left profile column */}
              <div className="sm:col-span-4 space-y-3">
                <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-2xs">
                  <div className="h-28 w-full rounded-lg bg-gradient-to-br from-amber-100 via-orange-100 to-rose-200 flex items-center justify-center relative overflow-hidden">
                    <div className="h-10 w-10 rounded-full bg-white/70 backdrop-blur-xs flex items-center justify-center text-xs font-bold text-gray-800">
                      {displayName.slice(0, 2).toUpperCase()}
                    </div>
                  </div>
                  <div className="mt-3 text-center">
                    <p className="text-[13px] font-semibold text-gray-900">
                      {displayName}
                    </p>
                    <p className="mt-1 text-[10px] text-gray-500 leading-relaxed line-clamp-3">
                      Yoga teacher &amp; wellness coach · slow living advocate.
                      Sharing what&apos;s helping me build a life that feels
                      good.
                    </p>
                    <div className="mt-3 flex items-center gap-1.5">
                      <span
                        style={{ backgroundColor: selectedAccent.hex }}
                        className="flex-1 rounded-md py-1.5 text-[10px] font-medium text-white transition-colors"
                      >
                        Send Enquiry
                      </span>
                      <span className="inline-flex items-center gap-0.5 rounded-md border border-gray-200 px-2 py-1.5 text-[10px] font-medium text-gray-700">
                        Connect
                        <ChevronDown className="h-2.5 w-2.5" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-gray-100 bg-white p-3">
                  <p className="text-[10.5px] font-semibold text-gray-800">
                    Highlights
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-1.5">
                    {["Yoga", "Retreats", "Studio", "Q&A"].map((tag) => (
                      <div key={tag} className="text-center">
                        <div className="h-8 rounded-md bg-gray-100" />
                        <span className="mt-1 block text-[8.5px] text-gray-500">
                          {tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Middle feed column */}
              <div className="sm:col-span-5 space-y-3">
                <div className="flex items-center gap-1.5">
                  {(["All", "Members Only", "Public"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFeedTab(tab)}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors cursor-pointer",
                        feedTab === tab
                          ? "bg-gray-900 text-white"
                          : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl border border-gray-100 bg-white p-3 space-y-2">
                  <p className="text-[10px] text-gray-400">Pinned · 1h ago</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-24 rounded-lg bg-gray-200/80 flex items-center justify-center">
                      <ImageIcon className="h-4 w-4 text-gray-400" />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="rounded-lg bg-gray-200/80" />
                      <div className="rounded-lg bg-gray-200/80" />
                      <div className="rounded-lg bg-gray-200/80" />
                      <div className="rounded-lg bg-gray-700 text-white text-[10px] font-semibold flex items-center justify-center">
                        +3
                      </div>
                    </div>
                  </div>
                  <p className="text-[10.5px] font-medium text-gray-800">
                    Sunday market haul + what&apos;s in my studio bag this week
                  </p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-white p-3 space-y-1">
                  <p className="text-[9.5px] text-gray-400">2h ago</p>
                  <p className="text-[10px] text-gray-600 leading-relaxed">
                    Three things I wish someone told me before my first year of
                    teaching yoga: your body will not look like your
                    students&apos; bodies, rest is a practice not a reward...
                  </p>
                </div>
              </div>

              {/* Right event & subscriptions column */}
              <div className="sm:col-span-3 space-y-3">
                <div
                  style={{
                    background: `linear-gradient(135deg, #18181b 0%, ${selectedAccent.hex} 160%)`,
                  }}
                  className="rounded-xl p-3 text-white"
                >
                  <span className="inline-block rounded-full bg-white/15 px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-wide">
                    Upcoming Event
                  </span>
                  <p className="mt-2 text-[11px] font-semibold leading-snug">
                    Live Q&amp;A: Building a Slow Morning Routine
                  </p>
                  <span className="mt-2.5 inline-block rounded-md bg-white px-2.5 py-1 text-[9.5px] font-semibold text-gray-900">
                    Set Reminder
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-semibold text-gray-900">
                      Subscriptions
                    </span>
                    <span className="text-[9.5px] text-gray-400">
                      View all ›
                    </span>
                  </div>

                  {[
                    { name: "Community", price: "₹199", desc: "Community posts & Lives" },
                    { name: "Inner Circle", price: "₹599", desc: "Everything + 1:1 access" },
                  ].map((tier) => (
                    <div
                      key={tier.name}
                      className="rounded-xl border border-gray-100 bg-white p-2.5"
                    >
                      <p className="text-[9.5px] text-gray-500">{tier.name}</p>
                      <p className="text-[13px] font-bold text-gray-900">
                        {tier.price}
                        <span className="text-[9px] font-normal text-gray-400">
                          /mo
                        </span>
                      </p>
                      <p className="text-[8.5px] text-gray-400 mt-0.5">
                        {tier.desc}
                      </p>
                      <div
                        style={{ backgroundColor: selectedAccent.hex }}
                        className="mt-2 rounded-md py-1 text-center text-[9.5px] font-medium text-white transition-colors"
                      >
                        Subscribe
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Right: Customization Controls */}
          <aside className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
              <h2 className="text-[16px] font-semibold text-gray-900">
                Make it yours
              </h2>
              <p className="mt-1 text-[12.5px] text-gray-500">
                Pick a look for your site. You can change this anytime.
              </p>

              {/* Color Picker */}
              <div className="mt-5">
                <span className="block text-[12px] font-medium text-gray-700">
                  Color
                </span>
                <div className="mt-2.5 flex items-center gap-4">
                  {ACCENT_OPTIONS.map((swatch) => {
                    const active = profile.accent === swatch.id;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => updateProfile({ accent: swatch.id })}
                        aria-pressed={active}
                        className="group flex flex-col items-center gap-1.5 cursor-pointer focus-visible:outline-none"
                      >
                        <span
                          className={cn(
                            "flex h-9 w-9 items-center justify-center rounded-full transition-all",
                            active
                              ? "ring-2 ring-gray-900 ring-offset-2"
                              : "hover:scale-105"
                          )}
                        >
                          <span
                            style={{ backgroundColor: swatch.hex }}
                            className="h-7 w-7 rounded-full"
                          />
                        </span>
                        <span
                          className={cn(
                            "text-[11px]",
                            active
                              ? "font-medium text-gray-900"
                              : "text-gray-500"
                          )}
                        >
                          {swatch.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Font Picker */}
              <div className="mt-6">
                <span className="block text-[12px] font-medium text-gray-700">
                  Font
                </span>
                <div className="mt-2.5 space-y-2">
                  {FONT_OPTIONS.map((font) => {
                    const active = profile.font === font.id;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => updateProfile({ font: font.id })}
                        aria-pressed={active}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-[13px] transition-colors cursor-pointer",
                          font.className,
                          active
                            ? "border-gray-900 bg-white font-medium text-gray-900 shadow-2xs"
                            : "border-transparent bg-[#f4f3ef] text-gray-700 hover:bg-[#eceae4]"
                        )}
                      >
                        <span className="text-[14px] font-semibold">Aa</span>
                        <span>{font.id}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Value props checklist */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 space-y-3.5">
              <div className="flex items-center gap-3 text-[12.5px] text-gray-600">
                <ImageIcon className="h-4 w-4 text-gray-500 shrink-0" />
                <span>Post exclusive content for your subscribers</span>
              </div>
              <div className="flex items-center gap-3 text-[12.5px] text-gray-600">
                <CreditCard className="h-4 w-4 text-gray-500 shrink-0" />
                <span>Sell memberships &amp; one-off unlocks</span>
              </div>
              <div className="flex items-center gap-3 text-[12.5px] text-gray-600">
                <Link2 className="h-4 w-4 text-gray-500 shrink-0" />
                <span>Replace every other bio link with this one</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom Action Row */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button
            variant="purple"
            size="lg"
            style={{ backgroundColor: selectedAccent.hex }}
            onClick={() => goToDashboard(false)}
          >
            Complete Building the Website
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => goToDashboard(true)}
          >
            Skip to Dashboard
          </Button>
        </div>
      </div>
    </main>
  );
}
