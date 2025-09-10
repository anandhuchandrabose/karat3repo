import { useState, useEffect } from "react";
import { Header1 } from "@/components/ui/header";
import { FeatureStepsDemo } from "../pages/FeatureSteps";
import { Feature108Demo } from "../pages/featureTabs";
import { Footer } from "../pages/Footer";
import HeroGeometricPage from "../pages/hero";
import { PricingSectionPage } from "../pages/Pricing";
import AboutCoach from "../pages/coach";
import InfiniteSliderBasic from "../pages/InfiniteSliderBasic";
import VideoBackground from "../pages/VideoBackground";

function Page() {
  const [activeComponent, setActiveComponent] = useState("hero");
  const [isGlitching, setIsGlitching] = useState(false);

  const switchToVideo = () => {
    console.log("Switching to video...");
    setIsGlitching(true);
    setTimeout(() => {
      setActiveComponent("video");
      setIsGlitching(false);
      console.log("Switched to video, activeComponent:", "video");
    }, 500);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      switchToVideo();
    }, 7000);
    return () => clearTimeout(timer);
  }, []);

  // Log state changes for debugging
  useEffect(() => {
    console.log("Current activeComponent:", activeComponent);
  }, [activeComponent]);

  const containerStyle: React.CSSProperties = {
    position: "relative",
    height: "100vh",
    transition: "opacity 0.3s ease-in-out",
    opacity: isGlitching ? 0.7 : 1,
    animation: isGlitching ? "glitch 2.5s linear" : "none",
    zIndex: 0, // Ensure container stays above video’s -1 zIndex
  };

  return (
    <div className="bg-black" style={{ position: "relative", minHeight: "100vh" }}>
      <Header1 />
      <div style={containerStyle}>
        {activeComponent === "hero" ? <HeroGeometricPage /> : <VideoBackground />}
      </div>
      <div style={{ position: "relative", zIndex: 1 }}>
        <FeatureStepsDemo />
        <InfiniteSliderBasic />
        <AboutCoach />
        <Feature108Demo />
        <PricingSectionPage />
        <Footer />
      </div>
    </div>
  );
}

export default Page;

// CSS in globals.css
const glitchAnimation = `
  @keyframes glitch {
    0% { transform: translate(0); }
    20% { transform: translate(-3px, 3px); }
    40% { transform: translate(-3px, -3px); }
    60% { transform: translate(3px, 3px); }
    80% { transform: translate(3px, -3px); }
    100% { transform: translate(0); }
  }
`;