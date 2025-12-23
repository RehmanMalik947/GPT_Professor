"use client";
import React, { useState } from "react";
import {
    Search,
    Sparkles,
    Paperclip,
    SearchCode,
    ArrowRight,
    Hammer,
    Layout,
    RefreshCcw,
    FileText,
    BookOpen,
    BarChart3,
    GraduationCap,
    Zap,
    PenTool,
    SearchCheck,
    Tag,
    Globe,
    Cpu,
    Database,
    Library,
    FileJson,
    Presentation,
    Table,
    FileType,
    ClipboardCheck,
    Languages,
    History
} from "lucide-react";

// Poore modules ka data (Har tab ke liye 8 cards)
const tabContent = {
    0: [ // "I Want to" - Actions
        { title: "Search Papers", desc: "Find Relevant Research", icon: Search, color: "bg-[#be185d]" },
        { title: "Write a Report", desc: "AI Powered Writing", icon: PenTool, color: "bg-[#b91c1c]" },
        { title: "Review Literature", desc: "Analyze Sources", icon: BookOpen, color: "bg-[#4338ca]" },
        { title: "Analyze Data", desc: "Analyze Sources", icon: BarChart3, color: "bg-[#c2410c]" },
        { title: "Find Grants", desc: "Find Relevant Research", icon: GraduationCap, color: "bg-[#a16207]" },
        { title: "Extract Data", desc: "AI Powered Writing", icon: Zap, color: "bg-[#15803d]" },
        { title: "Review my Writing", desc: "Analyze Sources", icon: FileText, color: "bg-[#7e22ce]" },
        { title: "Search Patents", desc: "Analyze Sources", icon: SearchCheck, color: "bg-[#1d4ed8]" },
    ],
    1: [ // "Use to" - Tools & Models
        { title: "GPT-4o Model", desc: "Advanced Reasoning", icon: Cpu, color: "bg-[#059669]" },
        { title: "Web Search", desc: "Live Internet Access", icon: Globe, color: "bg-[#2563eb]" },
        { title: "Academic DB", desc: "Verified Journals", icon: Database, color: "bg-[#7c3aed]" },
        { title: "PDF Library", desc: "Your Uploaded Files", icon: Library, color: "bg-[#db2777]" },
        { title: "Deep Search", desc: "Step-by-step Analysis", icon: SearchCode, color: "bg-[#f59e0b]" },
        { title: "Translator", desc: "Multi-language Support", icon: Languages, color: "bg-[#06b6d4]" },
        { title: "Citation Engine", desc: "Auto-format Refs", icon: History, color: "bg-[#6366f1]" },
        { title: "Grammar Check", desc: "Style & Tone Fix", icon: ClipboardCheck, color: "bg-[#ec4899]" },
    ],
    2: [ // "Create Output" - Formats
        { title: "PDF Document", desc: "Professional Format", icon: FileType, color: "bg-[#dc2626]" },
        { title: "MS Word", desc: "Editable Docx File", icon: FileText, color: "bg-[#2b579a]" },
        { title: "JSON Export", desc: "Data Structures", icon: FileJson, color: "bg-[#ea580c]" },
        { title: "Presentation", desc: "Visual PPT Slides", icon: Presentation, color: "bg-[#d97706]" },
        { title: "Excel Sheet", desc: "Tabular Data", icon: Table, color: "bg-[#16a34a]" },
        { title: "Latex Code", desc: "Academic Publishing", icon: SearchCode, color: "bg-[#000000]" },
        { title: "Markdown", desc: "Clean Web Text", icon: Layout, color: "bg-[#475569]" },
        { title: "Summary Clip", desc: "Short TL;DR Version", icon: Zap, color: "bg-[#8b5cf6]" },
    ]
};

const taskTabs = [
    { title: "I Want to", icon: Sparkles },
    { title: "Use to", icon: Hammer },
    { title: "Create Output", icon: Layout },
];

export default function HomeScreen() {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div className="relative w-full min-h-full p-6 pt-3">
            {/* Pricing */}
            <div className="flex justify-end mb-3">
                <button className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] text-white text-[11px] font-bold rounded-md">
                    <Tag className="w-3 h-3 rotate-90" />
                    Pricing
                </button>
            </div>

            {/* Header */}
            <div className="flex flex-col items-center text-center mb-8">
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-[#eff6ff] border border-[#dbeafe] rounded-full text-[10px] font-bold text-[#2563eb] mb-4">
                    <Sparkles className="w-3 h-3" />
                    AI Agent Launched
                </div>

                <h1 className="text-2xl md:text-3xl font-extrabold text-[#0f172a] leading-snug mb-3">
                    An Intelligent Assistant to <br />
                    Simplify{" "}
                    <span className="bg-gradient-to-r from-[#931EFA] via-[#6C46FB] to-[#205CFB] bg-clip-text text-transparent">
                        Daily Research Tasks
                    </span>
                </h1>

                <p className="text-[12px] md:text-[13px] text-slate-500 max-w-lg font-light">
                    Write a research task or choose one below and SciSpace Agent will use the best AI Models.
                </p>
            </div>

            {/* Search */}
            <div className="max-w-2xl mx-auto mb-8">
                <div className="rounded-lg p-[2px]" style={{ background: "linear-gradient(90deg, #931EFA 0%, #6C46FB 48.08%, #205CFB 100%)" }}>
                    <div className="bg-[#f8fafc] rounded-lg p-3 shadow-sm">
                        <textarea
                            placeholder="Give me any task to work on..."
                            className="w-full bg-transparent outline-none text-slate-700 placeholder:text-slate-400 resize-none h-4 text-[12px]"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between mt-1 pt-1">
                    <div className="flex items-center gap-2">
                        <button className="p-2 text-slate-400 hover:bg-slate-100 rounded">
                            <Paperclip className="w-4 h-4" />
                        </button>
                        <button className="flex items-center gap-2 px-3 py-1 border border-slate-200 rounded text-[10px] font-bold text-slate-600">
                            <SearchCode className="w-4 h-4" />
                            Deep Search
                        </button>
                    </div>
                    <button className="p-2 bg-gradient-to-r from-[#a5b4fc] to-[#c084fc] text-white rounded">
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Tabs Navigation */}
            {/* Tabs Section - Pixel Perfect Version */}
            <div className="flex flex-col items-center mb-5">
                <h2 className="text-sm font-bold text-slate-800 mb-1">
                    Build your Perfect task
                </h2>
                <p className="text-[11px] text-slate-400 mb-4 font-medium">
                    Mix and match actions, tools, and outputs
                </p>

                {/* Main Container */}
                <div className="flex bg-[#efefef] p-1.5 rounded-[18px] gap-1 shadow-sm border border-slate-200/50">
                    {taskTabs.map((tab, idx) => {
                        const isActive = activeTab === idx;
                        return (
                            <button
                                key={idx}
                                onClick={() => setActiveTab(idx)}
                                className={`
                        relative flex items-center justify-center gap-2.5 
                        px-12 py-3 text-[14px] font-bold transition-all duration-300
                        ${isActive
                                        ? "text-white rounded-[14px] shadow-lg shadow-blue-500/20"
                                        : "text-[#1e293b] hover:text-black"
                                    }
                    `}
                                style={{
                                    background: isActive
                                        ? "linear-gradient(90deg, #931EFA 0%, #6C46FB 48.08%, #205CFB 100%)"
                                        : "transparent",
                                }}
                            >
                                {/* Icon - Size adjusted for perfect alignment */}
                                <tab.icon className={`w-[18px] h-[17px] ${isActive ? "text-white" : "text-black"}`} />

                                {/* Label */}
                                <span className="tracking-tight">{tab.title}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Dynamic Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {tabContent[activeTab as keyof typeof tabContent].map((task, index) => (
                    <div key={index} className="group flex flex-col bg-[#f8fafc] border border-slate-100 rounded-lg shadow-sm hover:shadow-md transition-all">
                        <div className="p-4 pb-3">
                            {/* Icon container - updated for white icon text */}
                            <div className={`w-10 h-8 ${task.color} text-white rounded-md flex items-center justify-center mb-3 shadow-sm`}>
                                <task.icon size={18} />
                            </div>
                            <h3 className="text-[12px] font-bold text-slate-800 mb-1">
                                {task.title}
                            </h3>
                            <p className="text-[10px] text-slate-400">
                                {task.desc}
                            </p>
                        </div>

                        <div className="mt-auto px-5 py-1 border-t border-slate-50 flex items-center justify-center gap-1 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest group-hover:text-indigo-600 transition-colors">
                            <RefreshCcw className="w-3 h-3" />
                            Run Task
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}