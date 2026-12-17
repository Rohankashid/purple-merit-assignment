"use client";

import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ToastProps {
  open: boolean;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  variant?: "success" | "dark";
}

export function Toast({
  open,
  message,
  actionLabel,
  onAction,
  variant = "success",
}: ToastProps) {
  if (!open) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 pointer-events-none"
    >
      <div
        className={cn(
          "pointer-events-auto inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[12.5px] font-medium text-white shadow-lg",
          variant === "success" ? "bg-[#388e5c]" : "bg-[#18181b]"
        )}
      >
        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{message}</span>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="ml-1 underline underline-offset-2 font-semibold hover:opacity-85 cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}
