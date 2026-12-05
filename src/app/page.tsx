import { Hero } from "@/components/Hero";
import { Proof } from "@/components/Proof";

import dynamic from "next/dynamic";

const MiniATSLeadMagnet = dynamic(() => import("@/components/MiniATSLeadMagnet").then(mod => mod.MiniATSLeadMagnet));
const Process = dynamic(() => import("@/components/Process").then(mod => mod.Process));
const Footer = dynamic(() => import("@/components/Footer").then(mod => mod.Footer));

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
