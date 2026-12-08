import { ContactBand, Events, Faq, Gallery, Halls, Hero, Steps, Tech } from "@/components/home";
import { Planner } from "@/components/planner";
import { DecorConfigurator, SampleMenus, Testimonials, WeddingIntro } from "@/components/wedding-experience";

export default function Home() {
  return (
    <>
      <WeddingIntro />
      <Hero />
      <Events />
      <Halls />
      <DecorConfigurator />
      <SampleMenus />
      <Planner />
      <Tech />
      <Gallery />
      <Steps />
      <Testimonials />
      <Faq />
      <ContactBand />
    </>
  );
}
