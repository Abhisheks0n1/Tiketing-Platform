import Link from "next/link";

export default function Home() {
  return (
    <div className="relative pt-20 pb-32 overflow-hidden">
      <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-5xl text-center space-y-12">
          <div className="flex justify-center">
             <div className="px-6 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-black uppercase tracking-[0.4em] text-cyan-400">
               Next-Generation Event Access
             </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-[-0.05em] leading-[0.8] uppercase italic text-glow">
            Seamless <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400">Booking.</span>
          </h1>
          
          <p className="mx-auto mt-12 max-w-2xl text-xl font-bold uppercase tracking-tight text-slate-400">
            Real-time pricing. Secure transactions. <br /> 
            <span className="text-white">Professional ticketing for high-demand events.</span>
          </p>

          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-10">
            <Link
              href="/events"
              className="group relative w-full sm:w-auto px-16 py-8 rounded-2xl bg-white text-black font-black uppercase tracking-widest italic overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative group-hover:text-white transition-colors">Browse Events</span>
            </Link>
            
            <Link href="/my-bookings" className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-colors border-b-2 border-transparent hover:border-cyan-500 pb-2">
              My History <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-56 grid grid-cols-1 md:grid-cols-3 gap-12">
           {[
             { title: 'Dynamic Rates', desc: 'Prices that adjust based on market demand and ticket availability.', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
             { title: 'Safe Sync', desc: 'Transactional concurrency ensures zero overselling during peak traffic.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
             { title: 'Pass Center', desc: 'Secure digital ticket management with full historical records.', icon: 'M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 003 11c0-2.778 1.123-5.288 2.947-7.117M13 11c0 2.789 1.133 5.308 2.966 7.132M13 11a10.001 10.001 0 003.018-7.038c0-1.834-.492-3.553-1.348-5.03' }
           ].map((feature, i) => (
             <div key={i} className="glass p-12 rounded-[3rem] border border-white/5 hover:border-indigo-500/30 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                   </svg>
                </div>
                <div className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-indigo-600 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-3xl font-black text-white mb-4 tracking-tighter uppercase italic">{feature.title}</h3>
                <p className="text-slate-500 font-bold leading-relaxed text-sm uppercase">{feature.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
