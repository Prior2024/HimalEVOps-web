export default function DashboardOverview() {
  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, Prior</h1>
          <p className="text-gray-400">Here is what is happening in your network today.</p>
        </div>
        <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-full">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
          <span className="text-green-400 text-sm font-bold">System Live</span>
        </div>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Card 1 */}
        <div className="bg-[#0A0E1A] p-6 rounded-2xl border border-white/10 shadow-lg group hover:-translate-y-1 transition-all duration-300 hover:border-[#00F0FF]/30">
          <p className="text-gray-400 text-sm font-mono tracking-widest">TOTAL CHARGERS</p>
          <p className="text-4xl font-bold text-white mt-2 group-hover:text-[#00F0FF] transition-colors">2,350</p>
        </div>
        {/* Card 2 */}
        <div className="bg-[#0A0E1A] p-6 rounded-2xl border border-white/10 shadow-lg group hover:-translate-y-1 transition-all duration-300 hover:border-[#DC143C]/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#DC143C]/10 blur-[20px]"></div>
          <p className="text-gray-400 text-sm font-mono tracking-widest">OFFLINE CHARGERS</p>
          <p className="text-4xl font-bold text-[#DC143C] mt-2">12</p>
        </div>
        {/* Card 3 */}
        <div className="bg-[#0A0E1A] p-6 rounded-2xl border border-white/10 shadow-lg group hover:-translate-y-1 transition-all duration-300 hover:border-yellow-500/30">
          <p className="text-gray-400 text-sm font-mono tracking-widest">OPEN TICKETS</p>
          <p className="text-4xl font-bold text-yellow-500 mt-2">4</p>
        </div>
      </div>

      {/* Innovative: Recent Activity Log */}
      <div className="bg-[#0A0E1A] rounded-2xl border border-white/10 p-6 shadow-lg">
        <h2 className="text-lg font-bold mb-4 border-b border-white/10 pb-4">Recent Activity</h2>
        <div className="space-y-4 font-mono text-sm">
          <div className="flex gap-4 items-center">
            <span className="text-green-400">[10:42 AM]</span>
            <span className="text-white">Agent Prior resolved Ticket #1042 (Wanbang - Grounding Error)</span>
          </div>
          <div className="flex gap-4 items-center">
            <span className="text-yellow-400">[10:35 AM]</span>
            <span className="text-white">Ticket #1041 created: Star Charge Fast 720 offline at Pokhara Resort</span>
          </div>
          <div className="flex gap-4 items-center">
            <span className="text-gray-400">[09:15 AM]</span>
            <span className="text-white">System check completed: All servers online.</span>
          </div>
        </div>
      </div>
    </div>
  );
}