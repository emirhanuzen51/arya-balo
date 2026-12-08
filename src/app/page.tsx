import { ContactBand, Events, Faq, Gallery, Halls, Hero, Steps, Tech } from "@/components/home";
import { Planner } from "@/components/planner";

export default function Home() {
  return (
    <>
      <Hero />
      <Events />
      <Halls />
      <Planner />
      <Tech />
      <Gallery />
      <Steps />
      <Faq />
      <ContactBand />
    </>
  );
}
