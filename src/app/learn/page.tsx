import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { SectionPlaceholder } from "@/components/layout/SectionPlaceholder";

export const metadata: Metadata = { title: "Learn & Earn" };

export default function LearnPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <SectionPlaceholder
          title="Learn & Earn"
          description="Creator playbooks, monetization guides, and platform tips."
        />
      </main>
    </div>
  );
}
