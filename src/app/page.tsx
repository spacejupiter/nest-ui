import HeroSection from "./components/homepage/hero";
import HowItWorks from "./components/homepage/how-it-works";
import Features from "./components/homepage/features";
import Integrations from "./components/homepage/integrations";
import UseCases from "./components/homepage/use-cases";
import Testimonials from "./components/homepage/testimonials";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <Features />
      <Integrations />
      <UseCases />
      <Testimonials />
    </>
  );
}
