import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { AnalyticsOverview } from "@/components/sections/OverviewSections";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <AnalyticsOverview />
      </main>
    </div>
  );
}
