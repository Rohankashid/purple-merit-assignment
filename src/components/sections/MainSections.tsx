"use client";

import React, { useState } from "react";
import { Calendar, Check, Clock, Plus, Sparkles } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";

export function BrandsWorkSection() {
  const [deals, setDeals] = useState([
    {
      id: "b1",
      brand: "Zomato",
      deliverable: "2 Instagram Reels + 3 Stories",
      budget: "₹45,000",
      timeline: "Oct 18 – Oct 25",
      status: "Pending",
    },
    {
      id: "b2",
      brand: "Lenskart",
      deliverable: "1 Dedicated Video Review",
      budget: "₹32,000",
      timeline: "Oct 22 – Oct 30",
      status: "Pending",
    },
    {
      id: "b3",
      brand: "Mamaearth",
      deliverable: "Product Box + 1 Reel (Barter + Fee)",
      budget: "₹15,000",
      timeline: "Nov 1 – Nov 8",
      status: "Pending",
    },
  ]);
  const [toast, setToast] = useState("");

  const updateStatus = (id: string, status: "Accepted" | "Declined") => {
    setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
    setToast(`Campaign ${status.toLowerCase()}`);
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-8 sm:py-7 space-y-6">
      <header>
        <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
          Brands &amp; Work
        </h1>
        <p className="mt-0.5 text-[13px] text-gray-500">
          Incoming brand collaboration briefs and AI-qualified leads.
        </p>
      </header>

      <div className="space-y-3.5">
        {deals.map((deal) => (
          <article
            key={deal.id}
            className="rounded-2xl border border-gray-200 bg-white p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5">
              <Avatar name={deal.brand} size="md" variant="dark" />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-[15px] font-semibold text-gray-900">
                    {deal.brand}
                  </h2>
                  <Badge
                    variant={
                      deal.status === "Accepted"
                        ? "green"
                        : deal.status === "Declined"
                        ? "red"
                        : "amber"
                    }
                  >
                    {deal.status}
                  </Badge>
                </div>
                <p className="text-[12.5px] text-gray-600">
                  {deal.deliverable}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-gray-400">
                  <Calendar className="h-3 w-3" />
                  {deal.timeline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[15px] font-bold text-gray-900 mr-2">
                {deal.budget}
              </span>
              {deal.status === "Pending" && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateStatus(deal.id, "Declined")}
                  >
                    Decline
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => updateStatus(deal.id, "Accepted")}
                  >
                    Accept brief
                  </Button>
                </>
              )}
            </div>
          </article>
        ))}
      </div>

      <Toast open={Boolean(toast)} message={toast} />
    </div>
  );
}

export function DmAutomationSection() {
  const [rules, setRules] = useState([
    {
      id: "r1",
      keyword: "BOOK",
      reply: "Hey! Here's my 1:1 call booking link: creator.link/aisha",
      triggers: 142,
      enabled: true,
    },
    {
      id: "r2",
      keyword: "COLLAB",
      reply: "Thanks for reaching out! Share your brief via creators.app/aanya",
      triggers: 38,
      enabled: true,
    },
    {
      id: "r3",
      keyword: "YOGA",
      reply: "Join my Inner Circle community for weekly live flows!",
      triggers: 89,
      enabled: false,
    },
  ]);

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-8 sm:py-7 space-y-6">
      <header>
        <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
          DM Automation
        </h1>
        <p className="mt-0.5 text-[13px] text-gray-500">
          Automatically reply to Instagram comments &amp; DMs with your booking
          link.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="rounded-2xl border border-gray-200 bg-white p-5 flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-gray-100 px-2.5 py-1 font-mono text-[12px] font-semibold text-gray-900">
                  {rule.keyword}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={rule.enabled}
                  onClick={() => toggleRule(rule.id)}
                  className={cn(
                    "h-6 w-10 rounded-full p-0.5 transition-colors cursor-pointer",
                    rule.enabled ? "bg-[#141416]" : "bg-gray-200"
                  )}
                >
                  <span
                    className={cn(
                      "block h-5 w-5 rounded-full bg-white transition-transform",
                      rule.enabled ? "translate-x-4" : "translate-x-0"
                    )}
                  />
                </button>
              </div>
              <p className="mt-3 text-[12.5px] text-gray-600 leading-relaxed">
                &ldquo;{rule.reply}&rdquo;
              </p>
            </div>
            <p className="flex items-center gap-1.5 text-[11.5px] text-gray-400">
              <Sparkles className="h-3.5 w-3.5" />
              Triggered {rule.triggers} times this month
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SchedulingPostsSection() {
  const [posts, setPosts] = useState([
    {
      id: "p1",
      title: "Morning Flow: 10-min Mobility Routine",
      audience: "Subscribers Only",
      scheduledFor: "Tomorrow · 9:00 AM",
    },
    {
      id: "p2",
      title: "Sunday Market Haul + Studio Bag",
      audience: "Public",
      scheduledFor: "Fri, Oct 9 · 6:00 PM",
    },
  ]);
  const [newTitle, setNewTitle] = useState("");

  const addPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setPosts((prev) => [
      {
        id: `p-${Date.now()}`,
        title: newTitle.trim(),
        audience: "Subscribers Only",
        scheduledFor: "Mon, Oct 12 · 10:00 AM",
      },
      ...prev,
    ]);
    setNewTitle("");
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-8 sm:py-7 space-y-6">
      <header>
        <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
          Scheduling Posts
        </h1>
        <p className="mt-0.5 text-[13px] text-gray-500">
          Queue upcoming exclusive posts and updates for your storefront.
        </p>
      </header>

      <form
        onSubmit={addPost}
        className="rounded-2xl border border-gray-200 bg-white p-4 flex flex-wrap items-center gap-3"
      >
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Draft a post title to schedule..."
          className="flex-1 min-w-[200px] h-10 rounded-xl border border-gray-200 px-3.5 text-[13px] focus:border-gray-900 focus:outline-none"
        />
        <Button type="submit" variant="primary" disabled={!newTitle.trim()}>
          <Plus className="h-4 w-4" />
          Schedule post
        </Button>
      </form>

      <div className="rounded-2xl border border-gray-200 bg-white divide-y divide-gray-100">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex flex-wrap items-center justify-between gap-3 p-4"
          >
            <div>
              <p className="text-[13.5px] font-semibold text-gray-900">
                {post.title}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-gray-500">
                <Clock className="h-3 w-3" />
                {post.scheduledFor}
              </p>
            </div>
            <Badge variant="neutral">
              <Check className="h-3 w-3" />
              {post.audience}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
