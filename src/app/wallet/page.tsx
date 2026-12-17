import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { SectionPlaceholder } from "@/components/layout/SectionPlaceholder";

export const metadata: Metadata = { title: "Wallet & Earnings" };

export default function WalletPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <SectionPlaceholder
          title="Wallet & Earnings"
          description="View payouts, call revenue, and withdrawal settings."
        />
      </main>
    </div>
  );
}
