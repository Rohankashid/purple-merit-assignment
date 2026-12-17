import type { Metadata } from "next";
import { WebsiteCustomizer } from "@/components/auth/WebsiteCustomizer";

export const metadata: Metadata = {
  title: "Customize Your Website",
  description:
    "Preview and customize your Creators.app storefront colors and typography.",
};

export default function WebsiteOnboardingPage() {
  return <WebsiteCustomizer />;
}
