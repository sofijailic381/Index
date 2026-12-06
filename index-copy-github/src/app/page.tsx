import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Formats } from "@/components/formats";
import { ServiceIndex } from "@/components/service-index";
import { Calculator } from "@/components/calculator";
import { Upload } from "@/components/upload";
import { Students } from "@/components/students";
import { Locations } from "@/components/locations";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Formats />
        <ServiceIndex />
        <Calculator />
        <Upload />
        <Students />
        <Locations />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
