import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { BrandsWorkSection } from "@/components/sections/MainSections";

export const metadata: Metadata = { title: "Brands & Work" };

export default function BrandsPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <BrandsWorkSection />
      </main>
    </div>
  );
}
