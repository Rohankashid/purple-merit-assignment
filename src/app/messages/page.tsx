import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { MessagesInbox } from "@/components/sections/OverviewSections";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <MessagesInbox />
      </main>
    </div>
  );
}
