import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { AvailabilityEditor } from "@/components/bookings/AvailabilityEditor";

export const metadata: Metadata = {
  title: "Availability & Pricing",
  description:
    "Configure your weekly hours, unavailable days, booking rules, and barter collaboration preferences.",
};

export default function AvailabilityPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <AvailabilityEditor />
      </main>
    </div>
  );
}
