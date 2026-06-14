import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { LiveVendorsPreview } from "@/components/LiveVendorsPreview";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Waitlist } from "@/components/Waitlist";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <LiveVendorsPreview />
        <Waitlist />
      </main>
      <SiteFooter />
    </>
  );
}
