import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import Clients from "@/components/Clients";
import Values from "@/components/Values";
import Locations from "@/components/Locations";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Industries />
      <Testimonials />
      <Clients />
      <Values />
      <Locations />
      <CTA />
    </>
  );
}
