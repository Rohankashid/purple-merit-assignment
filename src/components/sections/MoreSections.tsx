"use client";

import React, { useState } from "react";
import { ArrowUpRight, BookOpen, Check, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";

export function WalletEarningsSection() {
  const [balance, setBalance] = useState(24300);
  const [toast, setToast] = useState("");

  const handleWithdraw = () => {
    if (balance === 0) return;
    setToast(`Withdrawal of ₹${balance.toLocaleString("en-IN")} initiated`);
    setBalance(0);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-8 sm:py-7 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
            Wallet &amp; Earnings
          </h1>
          <p className="mt-0.5 text-[13px] text-gray-500">
            Track call payouts, escrow balances, and bank transfers.
          </p>
        </div>
        <Button
          variant="primary"
          disabled={balance === 0}
          onClick={handleWithdraw}
        >
          <Wallet className="h-4 w-4" />
          Withdraw to bank
        </Button>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#141416] p-5 text-white">
          <p className="text-[11.5px] text-gray-400">Available to withdraw</p>
          <p className="mt-1 text-[26px] font-bold">
            ₹{balance.toLocaleString("en-IN")}
          </p>
          <p className="mt-2 text-[11px] text-gray-400">
            Instant UPI &amp; IMPS supported
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-[11.5px] text-gray-500">Held in escrow</p>
          <p className="mt-1 text-[26px] font-bold text-gray-900">₹3,800</p>
          <p className="mt-2 text-[11px] text-gray-500">
            Released after call completion
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-[11.5px] text-gray-500">Lifetime earnings</p>
          <p className="mt-1 text-[26px] font-bold text-gray-900">₹1,48,500</p>
          <p className="mt-2 text-[11px] text-emerald-700 font-medium">
            +18% vs last month
          </p>
        </div>
      </section>

      <div className="rounded-2xl border border-gray-200 bg-white divide-y divide-gray-100">
        {[
          {
            title: "1:1 Video Call · Kabir Singh",
            date: "Today · 4:00 PM",
            amount: "+₹1,500",
            status: "Escrow",
          },
          {
            title: "Brand Collab · Zomato",
            date: "Oct 2, 2026",
            amount: "+₹25,000",
            status: "Settled",
          },
          {
            title: "1:1 Voice Call · Ananya Rao",
            date: "Sep 29, 2026",
            amount: "+₹800",
            status: "Settled",
          },
        ].map((tx) => (
          <div
            key={tx.title}
            className="flex items-center justify-between gap-3 p-4"
          >
            <div>
              <p className="text-[13.5px] font-semibold text-gray-900">
                {tx.title}
              </p>
              <p className="text-[11.5px] text-gray-500">{tx.date}</p>
            </div>
            <div className="text-right">
              <p className="text-[13.5px] font-bold text-gray-900">
                {tx.amount}
              </p>
              <Badge variant={tx.status === "Settled" ? "green" : "amber"}>
                {tx.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>

      <Toast open={Boolean(toast)} message={toast} />
    </div>
  );
}

export function LearnEarnSection() {
  const [completed, setCompleted] = useState<string[]>(["g1"]);

  const guides = [
    {
      id: "g1",
      title: "How to Price Your 1:1 Video & Voice Calls",
      category: "Bookings",
      readTime: "4 min read",
      summary:
        "Benchmarks from top creators on structuring 15-min vs 30-min call tiers.",
    },
    {
      id: "g2",
      title: "Converting Instagram Bio Traffic Into Paid Calls",
      category: "Growth",
      readTime: "5 min read",
      summary:
        "Use DM Automation keywords and a single creator.link to double bookings.",
    },
    {
      id: "g3",
      title: "Letting Your AI Agent Qualify Brand Collabs",
      category: "Brand Deals",
      readTime: "3 min read",
      summary:
        "Configure your AI assistant to capture budget and timeline before you hop on a call.",
    },
    {
      id: "g4",
      title: "Reducing No-Shows with Smart Notice Windows",
      category: "Operations",
      readTime: "3 min read",
      summary:
        "Why 24h booking notice and 15-min call buffers keep your calendar stress-free.",
    },
  ];

  const toggleDone = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-8 sm:py-7 space-y-6">
      <header>
        <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
          Learn &amp; Earn
        </h1>
        <p className="mt-0.5 text-[13px] text-gray-500">
          Playbooks to grow your 1:1 call revenue and brand partnerships.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {guides.map((guide) => {
          const isDone = completed.includes(guide.id);
          return (
            <article
              key={guide.id}
              className="rounded-2xl border border-gray-200 bg-white p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="neutral">{guide.category}</Badge>
                  <span className="text-[11.5px] text-gray-400">
                    {guide.readTime}
                  </span>
                </div>
                <h2 className="mt-3 text-[15px] font-semibold text-gray-900">
                  {guide.title}
                </h2>
                <p className="mt-1.5 text-[12.5px] text-gray-500 leading-relaxed">
                  {guide.summary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-gray-700">
                  <BookOpen className="h-3.5 w-3.5" />
                  Read playbook
                  <ArrowUpRight className="h-3 w-3" />
                </span>
                <Button
                  variant={isDone ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => toggleDone(guide.id)}
                >
                  {isDone && <Check className="h-3.5 w-3.5" />}
                  {isDone ? "Completed" : "Mark complete"}
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
