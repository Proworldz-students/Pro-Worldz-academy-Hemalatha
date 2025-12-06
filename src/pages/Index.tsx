import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CoursesSection from "@/components/CoursesSection";
import FeaturedSection from "@/components/FeaturedSection";
import AchievementsSection from "@/components/AchievementsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CoursesSection />
      <FeaturedSection />
      <AchievementsSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
