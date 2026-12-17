import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { HomeOverview } from "@/components/sections/OverviewSections";

export const metadata: Metadata = { title: "Home" };

export default function HomeDashboardPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <HomeOverview />
      </main>
    </div>
  );
}
