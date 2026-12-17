import React from "react";
import { cn } from "@/lib/cn";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "neutral" | "amber" | "green" | "red" | "dark";
  className?: string;
}

export function Badge({
  children,
  variant = "neutral",
  className,
}: BadgeProps) {
  const variants = {
    neutral: "bg-gray-100 text-gray-600 border-gray-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200/70",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    red: "bg-red-50 text-red-600 border-red-200/70",
    dark: "bg-gray-900 text-white border-gray-900",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-tight",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
