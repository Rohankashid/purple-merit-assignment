"use client";

import React from "react";
import { cn } from "@/lib/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "purple";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth = false,
      isLoading = false,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary: isDisabled
        ? "bg-[#e4e4e7] text-[#9ca3af] border border-transparent cursor-not-allowed"
        : "bg-[#141416] text-white border border-transparent hover:bg-[#27272a] active:bg-[#09090b] shadow-xs",
      secondary: isDisabled
        ? "bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed"
        : "bg-[#f4f4f5] text-gray-900 border border-transparent hover:bg-[#e4e4e7]",
      outline: isDisabled
        ? "bg-white text-gray-300 border border-gray-200 cursor-not-allowed"
        : "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 active:bg-gray-100 shadow-2xs",
      ghost: isDisabled
        ? "bg-transparent text-gray-300 cursor-not-allowed"
        : "bg-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-100",
      danger: isDisabled
        ? "bg-red-200 text-white border border-transparent cursor-not-allowed"
        : "bg-[#d94842] text-white border border-transparent hover:bg-[#c53b35] active:bg-[#b0322c] shadow-xs",
      purple: isDisabled
        ? "bg-indigo-200 text-white border border-transparent cursor-not-allowed"
        : "bg-[#5b3df5] text-white border border-transparent hover:bg-[#4c2fe0] active:bg-[#3f24c9] shadow-xs",
    };

    const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-8 px-3 text-[12.5px] rounded-lg gap-1.5",
      md: "h-10 px-4 text-[13.5px] rounded-lg gap-2",
      lg: "h-11 px-5 text-[14px] rounded-xl gap-2",
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2 select-none whitespace-nowrap cursor-pointer",
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {isLoading && (
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
