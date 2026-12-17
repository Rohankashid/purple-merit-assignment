import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { SectionPlaceholder } from "@/components/layout/SectionPlaceholder";

export const metadata: Metadata = { title: "Home" };

export default function HomeDashboardPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <SectionPlaceholder
          title="Good afternoon, Aanya"
          description="Here's what's happening with your page today. (Wireframe screen in Figma C51)"
          badgeText="Figma wireframe"
        />
      </main>
    </div>
  );
}
