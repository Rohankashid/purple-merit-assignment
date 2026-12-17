import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { SectionPlaceholder } from "@/components/layout/SectionPlaceholder";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <SectionPlaceholder
          title="Analytics"
          description="Track your storefront visits, conversion rates, and audience growth."
        />
      </main>
    </div>
  );
}
