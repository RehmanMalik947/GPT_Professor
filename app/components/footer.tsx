"use client";

import Image from "next/image";
import logo from "@/public/logo.png";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0f0720] py-2 flex flex-col items-center justify-center gap-3">
      
      {/* Logo Section */}
      <div className="flex items-center gap-1">
        <Image
          src={logo}
          alt="GPT Professor Logo"
          width={110}
          height={110}
          className="object-contain"
        />

        
      </div>

      {/* Address & Copyright */}
      <div className="text-white/60 text-[11px] font-medium tracking-wide text-center px-4">
        © 2025 | PubGenius Inc. | Suite # 217 691 S Milpitas Blvd Milpitas CA 95035, USA
      </div>
    </footer>
  );
}
