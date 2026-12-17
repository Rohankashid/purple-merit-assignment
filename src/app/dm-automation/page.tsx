import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { DmAutomationSection } from "@/components/sections/MainSections";

export const metadata: Metadata = { title: "DM Automation" };

export default function DmAutomationPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <DmAutomationSection />
      </main>
    </div>
  );
}
