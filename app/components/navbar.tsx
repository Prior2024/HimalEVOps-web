"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function NavbarContent() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if token exists whenever the route changes
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    router.push("/");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Live Map", path: "/map" },
    { name: "Services", path: "/services" },
    { name: "News", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 bg-[#050814]/85 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-[#DC143C] shadow-[0_0_25px_rgba(220,20,60,0.5)] group-hover:scale-105 transition-transform duration-300">
            <Image src="/logo.png" alt="HimalEVOps Logo" fill className="object-cover" />
          </div>
          <span className="text-2xl md:text-4xl font-bold tracking-wider text-white drop-shadow-lg">
            Himal<span className="text-[#DC143C]">EV</span>Ops
          </span>
        </Link>
        
        {/* NAVIGATION LINKS */}
        <div className="hidden md:flex gap-8 text-base font-medium">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.name} 
                href={link.path}
                className={`${
                  isActive 
                    ? "text-[#DC143C] font-bold border-b-2 border-[#DC143C] pb-1" 
                    : "text-gray-300 hover:text-[#003893] hover:-translate-y-0.5"
                } transition-all duration-200`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
        
        {/* DYNAMIC BUTTON */}
        {isLoggedIn ? (
          <button 
            onClick={handleLogout}
            className="bg-white/10 text-white border border-white/20 px-8 py-3 rounded-full text-sm font-bold hover:bg-[#DC143C] hover:scale-105 transition-all"
          >
            Logout
          </button>
        ) : (
          <Link href="/login">
            <button className="bg-[#DC143C] text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-[#003893] hover:scale-105 transition-all">
              Employee Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<div className="h-24 bg-[#050814] border-b border-white/10"></div>}>
      <NavbarContent />
    </Suspense>
  );
}