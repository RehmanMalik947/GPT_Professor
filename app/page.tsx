"use client";
import { useState } from "react";
import Sidebar from "./components/sidebar";
import Footer from "./components/footer"; // Import Footer
import HomeScreen from "./screens/home-screen"; 
import Citations from "./screens/citations";
import Humanizer from "./screens/humanizer";
import PricingPlan from "./screens/pricing-plan";

export default function MainPage() {
  const [activeTab, setActiveTab] = useState("home");

  const renderScreen = () => {
    switch (activeTab) {
      case "home": return <HomeScreen />;
      case "citations": return <Citations />;
      case "humanizer": return <Humanizer />;
      case "pricing-plan": return <PricingPlan />;
      default: return <HomeScreen />;
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-[#0f0720]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 ml-60 flex flex-col min-h-screen">
        {/* Content Area (White Card) */}
        <div className="flex-1 m-2 mb-0 bg-white rounded-[15px] shadow-2xl overflow-y-auto overflow-x-hidden">
          {renderScreen()}
        </div>

        {/* Footer (Outside the white card) */}
        <Footer />
      </main>
    </div>
  );
}