import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { SchedulingPostsSection } from "@/components/sections/MainSections";

export const metadata: Metadata = { title: "Scheduling Posts" };

export default function SchedulingPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <SchedulingPostsSection />
      </main>
    </div>
  );
}
