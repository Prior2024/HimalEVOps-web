"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import AuthGuard from "./AuthGuard";
import { useState, useEffect } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [userRole, setUserRole] = useState("agent");
  const [userName, setUserName] = useState("Agent");
  const pathname = usePathname();
  const router = useRouter();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        setUserRole(user.role || "agent");
        setUserName(user.name || "Agent");
      }
    } catch (err) {
      console.error("Failed to parse user data");
    }
  }, []);

  const menuItems = [
    { name: "Overview", path: "/dashboard", icon: "🏠", role: "all" },
    { name: "Error Lookup", path: "/dashboard/errors", icon: "🔍", role: "all" },
    { name: "Charger Network", path: "/dashboard/network", icon: "🔌", role: "all" },
    { name: "Tickets", path: "/dashboard/tickets", icon: "🎫", role: "all" },
    { name: "Admin Settings", path: "/dashboard/admin", icon: "⚙️", role: "admin" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <AuthGuard>
      <div className="flex h-screen bg-[#050814] text-white overflow-hidden pt-24">
        
        {/* SIDEBAR (Desktop Only) */}
        <aside className="w-64 bg-[#0A0E1A] border-r border-white/10 flex-col hidden md:flex relative">
          <div className="absolute top-0 left-0 w-full h-32 bg-[#DC143C]/5 blur-[50px] pointer-events-none"></div>

          <div className="h-20 flex items-center px-6 border-b border-white/10 relative z-10">
            <span className="text-xl font-bold tracking-wider">
              Himal<span className="text-[#DC143C]">EV</span>Ops
            </span>
          </div>
          
          <nav className="flex-1 p-4 space-y-2 relative z-10">
            {menuItems
              .filter((item) => item.role === "all" || item.role === userRole)
              .map((item) => {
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
                    <span className={isActive ? "animate-pulse" : ""}>{item.icon}</span>
                    {item.name}
                  </Link>
                );
              })}
          </nav>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#003893]/10 blur-[120px] rounded-full pointer-events-none"></div>

          {/* TOP BAR */}
          <header className="h-20 bg-[#0A0E1A]/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-4 md:px-8 relative z-50 shrink-0">
            <h1 className="text-lg md:text-xl font-bold text-white tracking-wide">Workspace</h1>
            
            {/* User Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 focus:outline-none"
              >
                <span className="text-sm text-gray-400 hidden md:block">Agent: {userName}</span>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#DC143C] to-[#003893] flex items-center justify-center font-bold shadow-lg hover:scale-105 transition-transform">
                  {userName.charAt(0).toUpperCase()}
                </div>
              </button>

              {/* Dropdown Menu */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-[#0A0E1A] border border-white/10 rounded-xl shadow-2xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-white/10 md:hidden">
                    <p className="text-sm text-gray-400">Agent: {userName}</p>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-2"
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          </header>

          {/* PAGE CONTENT */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 relative z-10">
            {children}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}