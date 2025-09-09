import Image from "next/image";
import HeroSection from "./langing/compoent/herosection";
import HeaderLanding from "./langing/compoent/headerLanding";
import CallToAction from "./langing/compoent/callToAction";
import CategoriesSection from "./langing/compoent/sectionCategorie";
import FranquencyQuestion from "./langing/compoent/franquencyQuestion";
import Footer from "./langing/compoent/footer";


export default function Home() {
  return (
    <main>
      <HeaderLanding/>
      <HeroSection />
      <CallToAction />
      <CategoriesSection/>
      <FranquencyQuestion/>
      <Footer/>
    </main>
  );
}
