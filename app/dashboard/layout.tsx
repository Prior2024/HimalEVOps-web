"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { name: "Overview", path: "/dashboard", icon: "🏠" },
    { name: "Error Lookup", path: "/dashboard/errors", icon: "🔍" },
    { name: "Charger Network", path: "/dashboard/network", icon: "🔌" },
    { name: "Tickets", path: "/dashboard/tickets", icon: "🎫" },
    { name: "Admin Settings", path: "/dashboard/admin", icon: "⚙️" },
  ];

  return (
    <div className="flex h-screen bg-[#050814] text-white overflow-hidden pt-24">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0A0E1A] border-r border-white/10 flex flex-col hidden md:flex relative">
        {/* Glow effect behind sidebar */}
        <div className="absolute top-0 left-0 w-full h-32 bg-[#DC143C]/5 blur-[50px] pointer-events-none"></div>

        <div className="h-20 flex items-center px-6 border-b border-white/10 relative z-10">
          <span className="text-xl font-bold tracking-wider">
            Himal<span className="text-[#DC143C]">EV</span>Ops
          </span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 relative z-10">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.name} 
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? "bg-[#DC143C]/10 text-[#DC143C] font-bold border border-[#DC143C]/30 shadow-[0_0_15px_rgba(220,20,60,0.15)] scale-[1.02]" 
                    : "text-gray-400 hover:bg-white/5 hover:text-white hover:translate-x-1"
                }`}
              >
                <span className={`${isActive ? "animate-pulse" : ""}`}>{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 relative z-10">
          <button className="w-full py-3 bg-white/5 rounded-xl text-sm font-bold text-gray-400 hover:text-white hover:bg-[#DC143C] hover:shadow-[0_0_20px_rgba(220,20,60,0.4)] transition-all duration-300 active:scale-95">
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Subtle background glow for main area */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#003893]/10 blur-[120px] rounded-full pointer-events-none"></div>

        {/* TOP BAR */}
        <header className="h-20 bg-[#0A0E1A]/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-8 relative z-10">
          <h1 className="text-xl font-bold text-white tracking-wide">Employee Workspace</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Agent: Prior A.</span>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#DC143C] to-[#003893] flex items-center justify-center font-bold shadow-lg cursor-pointer hover:scale-105 transition-transform">
              P
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto p-8 relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}