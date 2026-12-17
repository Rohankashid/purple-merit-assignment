import React from "react";
import { cn } from "@/lib/cn";

export interface AvatarProps {
  name: string;
  src?: string | null;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark";
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function Avatar({
  name,
  src,
  size = "md",
  variant = "light",
  className,
}: AvatarProps) {
  const sizeMap = {
    sm: "h-7 w-7 text-[11px]",
    md: "h-9 w-9 text-[12px]",
    lg: "h-10 w-10 text-[13px]",
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn(
          "rounded-full object-cover shrink-0 border border-gray-200",
          sizeMap[size],
          className
        )}
      />
    );
  }

  return (
    <span
      aria-label={name}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold shrink-0 select-none",
        variant === "dark"
          ? "bg-[#27272a] text-white"
          : "bg-gray-100 text-gray-700 border border-gray-200",
        sizeMap[size],
        className
      )}
    >
      {getInitials(name)}
    </span>
  );
}
