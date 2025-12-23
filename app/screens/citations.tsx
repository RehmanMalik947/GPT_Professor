"use client";
import React from "react";
import { ChevronDown } from "lucide-react";

export default function Citations() {
  // Custom Gradient Value
  const customGradient = "linear-gradient(92.51deg, #DD0484 0%, #9E1CEF 97.9%)";

  return (
    <div className="w-full min-h-full p-8 pt-4">
      {/* Top Header Buttons */}
      <div className="flex justify-end gap-3 mb-6">
        <button className="px-8 py-2 border border-slate-200 text-slate-700 text-sm font-bold rounded-lg hover:bg-slate-50 transition-all">
          Login
        </button>
        {/* Updated Sign up button with custom gradient */}
        <button 
          className="px-8 py-2 text-white text-sm font-bold rounded-lg hover:opacity-90 transition-all shadow-md"
          style={{ background: customGradient }}
        >
          Sign up
        </button>
      </div>

      {/* Main Title Section */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-2">
          Free <span className="text-[#6C46FB]">Citation Generator</span>
        </h1>
        <p className="text-sm text-slate-400 font-medium">
          Instantly create, edit, and save citations in over 1,000 different styles, for free and without limits.
        </p>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto items-start">
        
        {/* Left Column: Citation Information */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">Citation Information</h2>

          <div className="space-y-6">
            {/* Citation Style */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1">
                Citation Style
              </label>
              <div className="flex gap-6">
                {["APA", "MLA", "Chicago"].map((style) => (
                  <label key={style} className="flex items-center gap-2 cursor-pointer group">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${style === "APA" ? "border-[#DD0484]" : "border-slate-300"}`}>
                      {style === "APA" && <div className="w-2 h-2 bg-[#DD0484] rounded-full" />}
                    </div>
                    <span className={`text-sm font-medium ${style === "APA" ? "text-slate-800" : "text-slate-500"}`}>{style}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Source */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-">
                Source
              </label>
              <div className="relative">
                <select className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 text-sm appearance-none outline-none focus:border-[#9E1CEF]">
                  <option>Book</option>
                  <option>Journal</option>
                  <option>Website</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Contributor Grid */}
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-3">
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Contributor</label>
                <div className="relative">
                  <select className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm appearance-none bg-slate-50/50 text-slate-400">
                    <option>Author</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-3 w-3 h-3 text-slate-300" />
                </div>
              </div>
              {["First Name *", "Middle Initial", "Last Name *", "Suffix"].map((label, i) => (
                <div key={label} className={i === 1 ? "col-span-2" : i === 3 ? "col-span-1" : "col-span-3"}>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1 truncate">{label}</label>
                  <input type="text" className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#9E1CEF]" />
                </div>
              ))}
            </div>

            {/* Updated Full Citation Section with Gradient Button Style */}
            <div className="flex flex-col items-center py-2">
              <button 
                className="px-10 py-2 text-[#DD0484] font-bold text-lg rounded-full  mb-1 transition-transform active:scale-95"
                
              >
                Full Citation
              </button>
              <p className="text-[11px] text-slate-500 max-w-md text-center leading-relaxed">
                Use webpage when there is no reference category that fits and the work has no parent or overarching publication (e.g. journal, blog) other than the website itself.
              </p>
            </div>

            {/* Year & URL */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Year *</label>
              <input type="text" className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#9E1CEF]" />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">URL</label>
              <input type="text" className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#9E1CEF]" />
            </div>
          </div>
        </div>

        {/* Right Column: References */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-8 shadow-sm min-h-[500px] flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-1">References</h2>
          <p className="text-md text-slate-500 mb-12">You have no Saved Citations</p>
          
          <div className="relative w-48 h-48 flex items-center justify-center">
            <div className="absolute inset-0 border-[16px] border-[#93c5fd] rounded-full opacity-60"></div>
            <div className="absolute w-[120%] h-[16px] bg-[#93c5fd] rounded-full rotate-[-45deg] opacity-60"></div>
          </div>
        </div>

      </div>
    </div>
  );
}