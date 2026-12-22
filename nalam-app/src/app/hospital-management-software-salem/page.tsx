import type { Metadata } from "next";
import { LocationLandingPage } from "@/components/sections/LocationLandingPage";
import { salemPage } from "@/lib/location-pages";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: salemPage.seoTitle,
  description: salemPage.metaDescription,
  path: salemPage.path,
  absoluteTitle: true,
  keywords: [
    salemPage.primaryKeyword,
    "Healthcare Software in Salem",
    "Clinic Management Software in Salem",
    "Laboratory Management Software in Salem",
    "Hospital Billing Software in Salem",
    "Pharmacy Management Software in Salem",
  ],
});

export default function HospitalManagementSoftwareSalemPage() {
  return <LocationLandingPage page={salemPage} />;
}
