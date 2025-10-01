import Navbar from "@/components/Layout/Header";
import Hero from "@/components/Landing/Hero";
import FeaturedFoods from "@/components/Landing/Hero";
import Footer from "@/components/Layout/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <Navbar />
      <main>
        <Hero />
        <FeaturedFoods  />
      </main>
      <Footer />
    </div>
  );
}
