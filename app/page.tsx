import AboutSection from "@/components/AboutSection";
import ClientReviews from "@/components/ClientReviews";
import ContactUs from "@/components/ContactUs";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import TrustMarquee from "@/components/TrustMarquee";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HeroSection />
      <TrustMarquee />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <TeamSection />
      <ClientReviews />
      <ContactUs />
    </div>
  );
}
