"use client";
import { Home, Quote, PenTool, FileText, Plus, Settings2 } from "lucide-react";
import logo from "../../public/logo.png";
import button from "../../public/Button → SVG.png";
import Image from "next/image"; 
export default function Sidebar({
    activeTab,
    setActiveTab,
}: {
    activeTab: string;
    setActiveTab: (id: string) => void;
}) {
    const menuItems = [
        { id: "home", label: "Home", icon: Home },
        { id: "citations", label: "Citations", icon: Quote },
        { id: "humanizer", label: "AI Humanizer", icon: PenTool },
        { id: "pricing-plan", label: "Pricing Plan", icon: FileText },
    ];

    return (
        <aside className="w-60 h-screen bg-[#150b2e] text-white flex flex-col p-3 fixed left-0 top-0 border-r border-white/5 z-50">

            {/* Logo */}
            <div className="flex items-center justify-between mb-4">
                <Image
                    src={logo}
                    alt="GPT Professor Logo"
                    width={140}
                    height={140}
                    priority
                    className="object-contain"
                />
                <Image 
                    src={button}
                    alt="Button SVG"
                    width={20}
                    height={20}
                />
            </div>




            {/* New Chat */}
            <button className="w-full py-2 mb-6 text-sm bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 active:scale-95">
                <Plus className="w-4 h-4" />
                New Chat
            </button>

            {/* Menu */}
            <nav className="flex-1 space-y-1">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${activeTab === item.id
                            ? "bg-[#6366f1] text-white"
                            : "text-gray-400 hover:bg-white/5 hover:text-white"
                            }`}
                    >
                        <item.icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>

            {/* Bottom Card */}
            <div className="mt-auto bg-white/5 border border-white/10 p-3 rounded-xl">
                <p className="text-[10px] text-gray-300 mb-3 leading-tight">
                    Log in to access your chat history
                </p>
                <div className="grid grid-cols-2 gap-2">
                    <button className="py-1.5 text-[10px] font-bold bg-white text-black rounded-md">
                        Login
                    </button>
                    <button className="py-1.5 text-[10px] font-bold bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-md">
                        Sign up
                    </button>
                </div>
            </div>
        </aside>
    );
}
