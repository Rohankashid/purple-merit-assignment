import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { SectionPlaceholder } from "@/components/layout/SectionPlaceholder";

export const metadata: Metadata = { title: "Scheduling Posts" };

export default function SchedulingPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <SectionPlaceholder
          title="Scheduling Posts"
          description="Plan and schedule upcoming posts for your subscribers."
        />
      </main>
    </div>
  );
}
