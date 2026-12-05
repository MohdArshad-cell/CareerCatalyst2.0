import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background relative z-10 overflow-x-hidden pt-24 md:pt-32">
      <Pricing />
      <Footer />
    </main>
  );
}
