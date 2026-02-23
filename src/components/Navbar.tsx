"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Info } from "lucide-react";

const links = [
  { href: "/", label: "Website Demo", tip: "Client-facing website with live AI chatbot" },
  { href: "/dashboard", label: "Dashboard", tip: "Real-time CRM showing captured leads" },
  { href: "/analytics", label: "Analytics", tip: "AI performance metrics & ROI data" },
  { href: "/admin", label: "Admin Panel", tip: "Full system control & configuration" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Demo Guide Banner */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-[#3b82f6] to-[#10b981] text-white text-center py-1.5 px-4">
        <div className="flex items-center justify-center gap-2 text-xs font-medium">
          <Info className="w-3.5 h-3.5" />
          <span>DEMO WALKTHROUGH — Navigate each tab to see how DASH AI works end-to-end: Website → Dashboard → Analytics → Admin</span>
        </div>
      </div>

      <nav className="fixed top-[30px] left-0 right-0 z-50 bg-[#0f1923]/95 backdrop-blur-md border-b border-[#2a3a4a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-[#3b82f6] rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                DASH <span className="text-[#3b82f6]">AI</span>
              </span>
            </Link>

            <div className="hidden sm:flex items-center gap-1">
              {links.map((link, index) => {
                const isActive = pathname === link.href;
                return (
                  <div key={link.href} className="relative group">
                    <Link
                      href={link.href}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                        isActive
                          ? "bg-[#3b82f6]/15 text-[#3b82f6]"
                          : "text-[#94a3b8] hover:text-white hover:bg-[#1a2535]"
                      }`}
                    >
                      <span className="w-5 h-5 bg-[#3b82f6]/20 rounded-full flex items-center justify-center text-[10px] font-bold text-[#3b82f6]">{index + 1}</span>
                      {link.label}
                    </Link>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-[#1a2535] border border-[#2a3a4a] rounded-lg px-3 py-2 text-xs text-[#94a3b8] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl z-50">
                      {link.tip}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile menu */}
            <div className="sm:hidden flex items-center gap-1 overflow-x-auto">
              {links.map((link, index) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1 ${
                      isActive
                        ? "bg-[#3b82f6]/15 text-[#3b82f6]"
                        : "text-[#94a3b8]"
                    }`}
                  >
                    <span className="text-[10px]">{index + 1}.</span>
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
