import { Hero } from "@/components/Hero";
import { Proof } from "@/components/Proof";
import { MiniATSLeadMagnet } from "@/components/MiniATSLeadMagnet";
import { Process } from "@/components/Process";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative z-10 overflow-x-hidden">
      <Hero />
      <Proof />
      <MiniATSLeadMagnet />
      <Process />
      <Footer />
    </main>
  );
}
