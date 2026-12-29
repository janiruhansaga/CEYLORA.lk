import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Partnerships — Maison CEYLORA",
  description:
    "Partner with CEYLORA for luxury hotels, resorts, tourism boutiques, international stockists, or reach our Colombo fragrance concierge.",
};

export default function ContactPage() {
  return (
    <div className="bg-espresso pt-8 sm:pt-12">
      <ContactSection />
    </div>
  );
}
