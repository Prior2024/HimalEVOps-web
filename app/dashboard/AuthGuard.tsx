"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    // 1. Check for the token
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (!token || !userStr) {
      // Not logged in -> Kick to login
      router.push("/login");
      return;
    }

    // 2. Check Admin Role (If they try to access /dashboard/admin)
    if (pathname.includes("/admin")) {
      const user = JSON.parse(userStr);
      if (user.role !== "admin") {
        // If not admin, kick them to the main dashboard
        router.push("/dashboard");
        return;
      }
    }

    // 3. If everything is fine, allow them in
    setIsAuthorized(true);
  }, [router, pathname]);

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#050814] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#DC143C] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
}