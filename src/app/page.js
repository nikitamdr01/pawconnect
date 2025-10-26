import Image from "next/image";
import Header from "@/components/header";
import LandingHero from "@/components/landing";
import Vision from "@/components/vision";
import Footer from "@/components/footer";
export default function Home() {
  return (
    <div>
      <Header/>
      <LandingHero/>
      <Vision/>
      <Footer/>
    </div>
  );
}
