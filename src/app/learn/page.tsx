import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { LearnEarnSection } from "@/components/sections/MoreSections";

export const metadata: Metadata = { title: "Learn & Earn" };

export default function LearnPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <LearnEarnSection />
      </main>
    </div>
  );
}
