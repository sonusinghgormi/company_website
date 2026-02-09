import Hero from "../src/components/home/Hero";
import Benefits from "../src/components/home/Benefits";
 import Nutrition from "../src/components/home/Nutrition";
 import ProcessFlow from "../src/components/home/ProcessFlow";
 import Comparison from "../src/components/home/Comparison";
 import USP from "../src/components/home/USP";
 import CertificationPreview from "../src/components/home/CertificationPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <Benefits />
       <Nutrition />
      <ProcessFlow />
       <Comparison />
       <USP />
       <CertificationPreview />
    </>
  );
}
