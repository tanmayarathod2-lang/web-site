import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import FeaturedExperiences from "@/components/landing/FeaturedExperiences";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main
      data-testid="landing-page"
      className="bg-[color:var(--wild-bg)] text-[color:var(--wild-text)]"
    >
      <Navbar />
      <Hero />
      <FeaturedExperiences />
      <WhyChooseUs />
      <Footer />
    </main>
  );
}
