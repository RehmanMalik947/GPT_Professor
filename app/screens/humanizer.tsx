"use client";
import React from "react";
import { 
  ChevronDown, 
  Sparkles, 
  PenTool, 
  Briefcase, 
  FileText, 
  Upload, 
  Zap, 
  ThumbsUp, 
  ThumbsDown, 
  Download, 
  Copy,
  Link as LinkIcon,
  Lightbulb,
  TrendingUp
} from "lucide-react";

export default function HumanizerScreen() {
  const primaryGradient = "linear-gradient(92.51deg, #DD0484 0%, #9E1CEF 97.9%)";
  const toolBarGradient = "linear-gradient(90deg, #6366f1 0%, #4f46e5 100%)";

  return (
    <div className="w-full min-h-full p-8 pt-4 bg-white">
      {/* Top Header Buttons */}
      <div className="flex justify-end gap-3 mb-6">
        <button className="px-8 py-2 border border-slate-200 text-slate-700 text-sm font-bold rounded-lg hover:bg-slate-50 transition-all">
          Login
        </button>
        <button 
          className="px-8 py-2 text-white text-sm font-bold rounded-lg shadow-md"
          style={{ background: primaryGradient }}
        >
          Sign up
        </button>
      </div>

      {/* Main Header */}
      <div className="text-center mb-3">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-3">
          Superior AI Humanizer <span className="text-[#4f46e5]">to Humanize AI Text</span>
        </h1>
        <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Humanize AI transforms AI content into natural, human-like writing that bypasses all AI detection. Our advanced AI humanizer ensures perfect authenticity while preserving your message. Try it now!
        </p>
      </div>

      {/* Humanizer Tool UI */}
      <div className="max-w-6xl mx-auto mb-10">
        {/* Blue Toolbar */}
        <div className="bg-gradient-to-r from-[#931EFA] via-[#6C46FB] to-[#205CFB] p-3 rounded-t-xl flex items-center justify-between shadow-lg">
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-1.5 bg-white text-slate-800 text-[11px] font-bold rounded-md">
              <Briefcase className="w-3.5 h-3.5" /> Standard <ChevronDown className="w-3 h-3" />
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 bg-white text-slate-800 text-[11px] font-bold rounded-md">
              Select Readability Level <ChevronDown className="w-3 h-3" />
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 bg-white text-slate-800 text-[11px] font-bold rounded-md">
              Select Purpose <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-1.5 border border-white/30 text-white text-[11px] font-bold rounded-full hover:bg-white/10">
              <Sparkles className="w-3 h-3" /> Personalize
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 border border-white/30 text-white text-[11px] font-bold rounded-full hover:bg-white/10">
              <PenTool className="w-3 h-3" /> Goals
            </button>
          </div>
        </div>

        {/* Text Area Dual Panes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-slate-200 rounded-b-xl shadow-xl overflow-hidden">
          {/* AI Generated Text Side */}
          <div className="p-6 border-r border-slate-100 flex flex-col bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[11px] font-bold text-[#5e42ff]">AI Generated Text</span>
              <span className="text-[11px] font-bold text-[#5e42ff]">0 Character</span>
            </div>
            <textarea 
              className="w-full h-72 outline-none text-sm text-slate-600 resize-none border border-blue-100 rounded-lg p-4 bg-[#fcfdff]"
              placeholder="Type or Paste your text here ......"
            />
            <div className="flex items-center justify-between mt-3">
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-3 py-2 border border-blue-200 text-[#d946ef] text-[10px] font-bold rounded-md hover:bg-blue-50">
                  <FileText className="w-3 h-3" /> Humanize Text
                </button>
                <button className="flex items-center gap-2 px-3 py-2 border border-blue-200 text-[#d946ef] text-[10px] font-bold rounded-md hover:bg-blue-50">
                  <Upload className="w-3 h-3" /> Humanize File
                </button>
              </div>
              <button 
                className="px-8 py-2 text-white text-xs font-bold rounded-lg flex items-center gap-2 shadow-lg"
                style={{ background: primaryGradient }}
              >
                <Zap className="w-3.5 h-3.5 fill-white" /> Humanize
              </button>
            </div>
          </div>

          {/* Humanized Text Side */}
          <div className="p-6 flex flex-col bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[11px] font-bold text-[#5e42ff]">Humanized Text</span>
              <span className="text-[11px] font-bold text-[#5e42ff]">0 Character</span>
            </div>
            <div className="w-full h-72 border border-blue-100 rounded-lg p-4 bg-[#fcfdff] text-sm text-slate-400 italic">
              Your Humanized text will appear here....
            </div>
            <div className="flex items-center justify-between mt-3">
              <div className="flex gap-6 text-slate-400">
                <div className="flex flex-col items-center">
                  <span className="text-purple-500 font-bold">-</span>
                  <span className="text-[9px] font-bold uppercase tracking-wider">Word Count</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-purple-500 font-bold">-</span>
                  <span className="text-[9px] font-bold uppercase tracking-wider">Human Score</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-purple-500 font-bold">-</span>
                  <span className="text-[9px] font-bold uppercase tracking-wider">Readability</span>
                </div>
              </div>
              <div className="flex gap-4 text-slate-400">
                <ThumbsUp className="w-4 h-4 cursor-pointer hover:text-slate-600" />
                <ThumbsDown className="w-4 h-4 cursor-pointer hover:text-slate-600" />
                <Download className="w-4 h-4 cursor-pointer hover:text-slate-600" />
                <Copy className="w-4 h-4 cursor-pointer hover:text-slate-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      
    </div>
  );
}