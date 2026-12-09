import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-background relative z-10 overflow-x-hidden pt-28 md:pt-32">
      <FAQ />
      <Footer />
    </main>
  );
}
