import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import TherapyCategories from "@/components/home/TherapyCategories";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyUsSection from "@/components/home/WhyUsSection";
import RecoverySteps from "@/components/home/RecoverySteps";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import MarqueeSection from "@/components/home/MarqueeSection";
import AppointmentSection from "@/components/home/AppointmentSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <TherapyCategories />
      <ServicesGrid />
      <WhyUsSection />
      <RecoverySteps />
      <TestimonialsSection />
      <MarqueeSection />
      <AppointmentSection />
    </>
  );
}
