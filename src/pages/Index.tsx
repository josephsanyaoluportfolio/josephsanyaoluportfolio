import HeroSection from "@/components/HeroSection";
import ProofPoints from "@/components/ProofPoints";
import FeaturedWorkSection from "@/components/FeaturedWorkSection";
import MoreWorkSection from "@/components/MoreWorkSection";
import AboutPreviewSection from "@/components/AboutPreviewSection";
import ConnectSection from "@/components/ConnectSection";
import WorkingWithMe from "@/components/WorkingWithMe";
import VoicesOfTrust from "@/components/VoicesOfTrust";
import AmbientBackground from "@/components/AmbientBackground";

const Index = () => {
  return (
    <main className="relative overflow-hidden bg-background">
      {/* A. Home editorial atmosphere - almost imperceptible ambient lights */}
      <AmbientBackground
        glows={[
          // Hero: top right, faint cool blue
          { color: "#6EA8FE", opacity: 0.035, size: "1100px", blur: "260px", position: { top: "-260px", right: "-260px" } },
          // Featured Work: top left, warm grey
          { color: "#B8B0A6", opacity: 0.035, size: "1000px", blur: "260px", position: { top: "700px", left: "-260px" } },
          // About: bottom right, lavender
          { color: "#B9A7E0", opacity: 0.035, size: "1100px", blur: "280px", position: { top: "1900px", right: "-280px" } },
          // Contact CTA: top center, warm cream
          { color: "#EAD9B7", opacity: 0.04, size: "1200px", blur: "300px", position: { bottom: "-300px", left: "50%" } },
        ]}
      />
      <div className="relative z-10">
        <HeroSection />
        <ProofPoints />
        <FeaturedWorkSection />
        <MoreWorkSection />
        <AboutPreviewSection />
        <WorkingWithMe />
        <VoicesOfTrust />
        <ConnectSection />
      </div>
    </main>
  );
};

export default Index;
