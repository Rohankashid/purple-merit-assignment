import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface SectionPlaceholderProps {
  title: string;
  description: string;
  badgeText?: string;
}

export function SectionPlaceholder({
  title,
  description,
  badgeText = "Not in Figma scope",
}: SectionPlaceholderProps) {
  return (
    <div className="mx-auto max-w-[1040px] px-4 py-6 sm:px-8 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
              {title}
            </h1>
            <Badge variant="neutral">{badgeText}</Badge>
          </div>
          <p className="mt-1 text-[13px] text-gray-500">{description}</p>
        </div>

        <Link href="/bookings">
          <Button variant="primary" size="md">
            <Calendar className="h-4 w-4" />
            Go to Bookings
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Matches C51 wireframe layout in Figma */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-gray-200/80 bg-white p-4 space-y-2.5"
          >
            <div className="h-2.5 w-20 rounded-full bg-gray-200/80" />
            <div className="h-5 w-14 rounded-md bg-gray-100" />
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[1, 2].map((panel) => (
          <div
            key={panel}
            className="rounded-2xl border border-gray-200/80 bg-white p-6 space-y-3"
          >
            <div className="h-3 w-40 rounded-full bg-gray-200/80" />
            <div className="h-2.5 w-full rounded-full bg-gray-100" />
            <div className="h-2.5 w-5/6 rounded-full bg-gray-100" />
            <div className="h-2.5 w-2/3 rounded-full bg-gray-100" />
            <div className="h-24 w-full rounded-xl bg-gray-50 mt-4" />
          </div>
        ))}
      </div>
    </div>
  );
}
