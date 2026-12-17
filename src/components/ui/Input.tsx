"use client";

import React, { useId } from "react";
import { cn } from "@/lib/cn";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  label?: string;
  helperText?: string;
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  rightLabel?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      helperText,
      error,
      prefix,
      suffix,
      rightLabel,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    return (
      <div className="w-full space-y-1.5">
        {(label || rightLabel) && (
          <div className="flex items-center justify-between gap-2">
            {label && (
              <label
                htmlFor={inputId}
                className="block text-[12.5px] font-medium text-gray-900"
              >
                {label}
              </label>
            )}
            {rightLabel}
          </div>
        )}
        <div
          className={cn(
            "flex items-center h-10 w-full rounded-lg border bg-white px-3 text-[13.5px] transition-colors",
            error
              ? "border-red-500 focus-within:ring-2 focus-within:ring-red-500/20"
              : "border-gray-200 focus-within:border-gray-900 focus-within:ring-2 focus-within:ring-gray-900/10"
          )}
        >
          {prefix && (
            <span className="mr-2 flex items-center text-gray-500 select-none">
              {prefix}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={
              error ? errorId : helperText ? helperId : undefined
            }
            className={cn(
              "w-full bg-transparent text-gray-900 placeholder:text-gray-400 focus:outline-none disabled:cursor-not-allowed disabled:text-gray-400",
              className
            )}
            {...props}
          />
          {suffix && (
            <span className="ml-2 flex items-center text-gray-500">
              {suffix}
            </span>
          )}
        </div>
        {error ? (
          <p id={errorId} role="alert" className="text-[12px] text-red-600">
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="text-[11.5px] text-gray-500">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
