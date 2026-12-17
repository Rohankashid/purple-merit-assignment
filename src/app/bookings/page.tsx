import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { BookingsDashboard } from "@/components/bookings/BookingsDashboard";

export const metadata: Metadata = {
  title: "Bookings",
  description:
    "Manage 1:1 call requests from fans and brands, upcoming sessions, and live call lobbies.",
};

export default function BookingsPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <BookingsDashboard />
      </main>
    </div>
  );
}
