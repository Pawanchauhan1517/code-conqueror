import Layout from "@/components/Layout";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import GradientMarquee from "@/components/GradientMarquee";
import TeamSection from "@/components/home/TeamSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import PricingSection from "@/components/home/PricingSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <MarqueeStrip />
      <ServicesSection />
      <WhyChooseUsSection />
      <ExperienceSection />
      <GradientMarquee />
      <TeamSection />
      <PortfolioSection />
      <PricingSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
