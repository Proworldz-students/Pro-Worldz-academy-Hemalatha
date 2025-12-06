import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PartnersSection from "@/components/PartnersSection";
import CoursesSection from "@/components/CoursesSection";
import VideoSection from "@/components/VideoSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import LearningPathSection from "@/components/LearningPathSection";
import FeaturedSection from "@/components/FeaturedSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AchievementsSection from "@/components/AchievementsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PartnersSection />
      <CoursesSection />
      <VideoSection />
      <WhyChooseUsSection />
      <LearningPathSection />
      <FeaturedSection />
      <TestimonialsSection />
      <AchievementsSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
