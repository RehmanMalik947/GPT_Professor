"use client";
import React, { useState } from "react";
import { Search, ChevronDown, Check, Tag } from "lucide-react";

export default function PricingScreen() {
  const [isYearly, setIsYearly] = useState(false);
  
  // Specific Gradients
  const signUpGradient = "linear-gradient(92.51deg, #DD0484 0%, #9E1CEF 97.9%)";
  const mainGradient = "linear-gradient(90deg, #931EFA 0%, #6C46FB 48.08%, #205CFB 100%)";

  const plans = [
    {
      name: "Basic",
      price: "0",
      desc: "No credit card required",
      btnText: "Get Basic",
      isPopular: false,
      isAdvanced: false,
      features: [
        "100 credits per month for SciSpace Agent usage.",
        "1 Parallel task",
        "Limited Literature Review search",
        "Standard Model Access only",
        "Limited Chats with papers & PDFs",
        "Limited AI actions in Writer",
        "Limited Paraphraser outputs",
        "Limited AI powered notebooks",
        "Limited Paper summaries",
        "Add 5 columns in literature review",
        "Limited Citation Generations",
        "Limited Topic searches",
        "Limited Podcast Plays",
        "Limited AI Detections",
        "No Exports allowed",
      ],
    },
    {
      name: "Premium",
      price: "12",
      oldPrice: "20",
      desc: "per month; billed annually",
      btnText: "Get Premium",
      isPopular: true,
      isAdvanced: false,
      features: [
        "1200 credits per month for SciSpace Agent usage.",
        "2 Parallel tasks",
        "Unlimited Literature Review search",
        "High Quality Model Access",
        "Unlimited Chats with papers & PDFs",
        "Unlimited AI actions in Writer",
        "Unlimited Paraphraser outputs",
        "Unlimited AI powered notebooks",
        "Unlimited Paper summaries",
        "Add 50 columns in Literature Review",
        "Unlimited Citation Generations",
        "Unlimited Topic searches",
        "Unlimited Podcast Plays",
        "Unlimited AI Detections",
        "Unlimited Exports in all tools",
        "Export to RIS, CSV, BIB, Excel, XML",
        "Customise Chat settings",
      ],
    },
    {
      name: "Advanced",
      price: "70",
      oldPrice: "90",
      desc: "per month; billed annually",
      btnText: "Get Advanced",
      isPopular: false,
      isAdvanced: true,
      features: [
        "5500 credits per month for SciSpace Agent usage.",
        "4 Parallel tasks",
        "Everything in Premium",
        "Deep Review Model access",
        "See More",
      ],
    },
    {
      name: "Teams",
      price: "8",
      desc: "per user, per month",
      btnText: "Get Teams",
      isPopular: false,
      isAdvanced: false,
      features: [
        "Upto 5500 credits per user per month for SciSpace Agent usage.",
        "Upto 4 Parallel tasks",
        "Everything in Premium/Advanced",
        "Discounted pricing with more users",
        "Role management for Admins",
      ],
    },
  ];

  return (
    <div className="w-full min-h-full p-6 pt-2 bg-white font-sans">
      
      {/* Search Header Section */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex-1 max-w-xl">
          <div className="flex items-center border border-slate-200 rounded-lg bg-white shadow-sm overflow-hidden">
            <button className="flex items-center gap-1.5 px-4 py-2 text-slate-700 text-sm font-medium border-r border-slate-200 hover:bg-slate-50">
              Papers <ChevronDown size={14} />
            </button>
            <input 
              type="text" 
              placeholder="Get insights from top papers directly" 
              className="flex-1 px-4 py-2 text-sm outline-none placeholder:text-slate-400"
            />
            <div className="px-4 text-slate-400">
              <Search size={20} />
            </div>
          </div>
        </div>
        
        <div className="flex gap-4">
          <button className="px-8 py-2 text-slate-700 text-sm font-bold border border-slate-200 rounded-lg">Login</button>
          <button 
            className="px-8 py-2 text-white text-sm font-bold rounded-lg shadow-md"
            style={{ background: signUpGradient }}
          >
            Sign up
          </button>
        </div>
      </div>

      {/* Hero Header with Gradient Text */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
          Simple & <span style={{ background: mainGradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Transparent Pricing Plan</span>
        </h1>
        <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
          Write a research task or choose one below and SciSpace Agent will use the best AI Models, Tools and Data to complete it for you.
        </p>
      </div>

      {/* Monthly/Yearly Toggle with Gradient Active State */}
      <div className="flex justify-center mb-12">
        <div className="bg-[#f1f5f9] p-1.5 rounded-xl flex gap-1 w-80 shadow-sm border border-slate-200/50">
          <button 
            onClick={() => setIsYearly(false)}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${!isYearly ? 'text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
            style={{ background: !isYearly ? mainGradient : 'transparent' }}
          >
            Monthly
          </button>
          <button 
            onClick={() => setIsYearly(true)}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${isYearly ? 'text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
            style={{ background: isYearly ? mainGradient : 'transparent' }}
          >
            Yearly
          </button>
        </div>
      </div>

      {/* Flash Sale Banner */}
      <div className="max-w-6xl mx-auto mb-6 border border-purple-100 rounded-md py-1 px-4 flex items-center justify-center gap-2">
        <span className="text-[10px] text-slate-500">Flash sale till 10 November 2025. 30 percent discount on Premium & Advanced Plans with</span>
        <div className="bg-[#f3e8ff] text-[#9333ea] px-2 py-0.5 rounded flex items-center gap-1 text-[10px] font-bold">
          SCI30 <Tag size={10} className="rotate-90" />
        </div>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-blue-100 rounded-xl overflow-hidden shadow-sm max-w-7xl mx-auto">
        {plans.map((plan, idx) => (
          <div key={idx} className={`p-8 flex flex-col ${idx !== plans.length - 1 ? 'border-r border-blue-100' : ''}`}>
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-slate-800">{plan.name}</span>
                {plan.isPopular && <span className="text-[9px] font-bold bg-green-100 text-green-600 px-2 py-0.5 rounded-md">Most Popular</span>}
                {plan.isAdvanced && <span className="text-[9px] font-bold bg-orange-100 text-orange-600 px-2 py-0.5 rounded-md">AI Agent Launched</span>}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">${plan.price}</span>
                {plan.oldPrice && <span className="text-sm text-slate-400 line-through">${plan.oldPrice}</span>}
              </div>
              <p className="text-[11px] text-slate-400 mt-1 font-medium">{plan.desc}</p>
            </div>

            {/* Action Button - Updated for Advanced Plan Gradient */}
            <button 
              className={`w-full py-2 rounded-md text-[11px] font-bold mb-8 transition-all border ${
                plan.isAdvanced 
                ? 'text-white border-transparent shadow-lg shadow-blue-500/20' 
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
              style={plan.isAdvanced ? { background: mainGradient } : {}}
            >
              {plan.btnText}
            </button>

            <div className="space-y-4">
              <div className="border-t border-dashed border-slate-200 w-full mb-4"></div>
              {plan.features.map((feature, fIdx) => (
                <div key={fIdx} className="flex gap-2 group">
                  <div className="w-4 h-4 rounded-full border border-green-500 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={10} className="text-green-500" />
                  </div>
                  <span className={`text-[11px] font-medium leading-relaxed ${feature === 'See More' ? 'text-slate-400 flex items-center gap-1 cursor-pointer' : 'text-slate-600'}`}>
                    {feature}
                    {feature === 'See More' && <ChevronDown size={12} />}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}