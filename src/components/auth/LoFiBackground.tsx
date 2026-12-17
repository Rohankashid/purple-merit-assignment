import React from "react";

export function LoFiBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-white select-none"
    >
      <div className="mx-auto max-w-[1280px] px-8 py-6 blur-[2.5px] opacity-55">
        <header className="flex items-center justify-between">
          <div className="h-6 w-24 rounded bg-gray-200" />
          <nav className="hidden sm:flex items-center gap-6 text-xs text-gray-400">
            <span>Nav 1</span>
            <span>Nav 2</span>
            <span>Nav 3</span>
            <span>Nav 4</span>
          </nav>
          <div className="rounded-lg bg-gray-300 px-3.5 py-2 text-xs font-medium text-gray-600">
            Join as a Creator
          </div>
        </header>

        <div className="mt-20 flex flex-col items-center text-center">
          <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-300">
            PLACEHOLDER EYEBROW TEXT
          </div>
          <div className="mt-4 max-w-2xl text-4xl sm:text-5xl font-bold tracking-tight text-gray-300 leading-tight">
            Lo-Fi Dummy Headline Goes Here
          </div>
          <div className="mt-10 h-[380px] w-full max-w-[820px] rounded-2xl bg-[#f3f4f6]" />
        </div>
      </div>
    </div>
  );
}
