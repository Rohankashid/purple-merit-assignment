import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { WalletEarningsSection } from "@/components/sections/MoreSections";

export const metadata: Metadata = { title: "Wallet & Earnings" };

export default function WalletPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <WalletEarningsSection />
      </main>
    </div>
  );
}
