"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}/api/auth/login`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("user", JSON.stringify(data.user));
        router.push("/dashboard");
      } else {
        // This will now show the exact error from the backend
        setError(data.detail || "Invalid credentials");
        setLoading(false);
      }
    } catch (err) {
      setError("Cannot connect to backend server. Please try again.");
      setLoading(false);
    }
  };

  

  return (
    <div className="min-h-screen bg-[#050814] flex items-center justify-center relative overflow-hidden px-6">
      
      {/* Background Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#DC143C]/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#003893]/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-[#0A0E1A]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
        
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#DC143C] shadow-[0_0_20px_rgba(220,20,60,0.4)] mb-4">
            <Image src="/logo.png" alt="HimalEVOps Logo" fill className="object-cover" />
          </div>
          <h1 className="text-2xl font-bold tracking-wider text-white">
            Employee Login
          </h1>
          <p className="text-gray-400 text-sm mt-1">Access the Remote Operations Center</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center animate-fade-in-up">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Work Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="agent@himelevops.com"
              className="w-full bg-[#050814] border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-[#DC143C] focus:ring-1 focus:ring-[#DC143C] transition-all"
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#050814] border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-[#DC143C] focus:ring-1 focus:ring-[#DC143C] transition-all"
              required 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#DC143C] text-white font-bold py-4 rounded-xl hover:bg-[#003893] hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(220,20,60,0.3)] disabled:opacity-50 disabled:cursor-not-allowed mt-2 flex justify-center items-center"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              "Secure Login"
            )}
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-8 text-center">
          <Link href="/" className="text-sm text-gray-500 hover:text-[#DC143C] transition-colors">
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}