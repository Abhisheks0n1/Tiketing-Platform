import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function getEvents() {
  try {
    const res = await fetch(`${API_URL}/events`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return res.json();
  } catch (e) {
    console.error("Failed to fetch events:", e);
    return [];
  }
}

export default async function EventsPage() {
  const events = await getEvents();

  if (events.length === 0) {
    return(
      <div>
        <p>No events found</p>
      </div>
    )
  }

  return (
    <div className="space-y-20 animate-in">
      <div className="text-center space-y-6">
        <h1 className="text-8xl font-black tracking-tighter text-white uppercase italic text-glow">
          Available <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400">Events</span>
        </h1>
        <p className="text-slate-500 text-sm max-w-2xl mx-auto font-black uppercase tracking-[0.3em]">
          Browse and secure your spot in the future of entertainment.
        </p>
      </div>
      
      {events.length === 0 ? (
        <div className="text-center py-32 glass rounded-[4rem] border-dashed border-2 border-white/5">
          <p className="text-slate-500 text-xl font-black uppercase tracking-widest italic">Scanning for events...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {events.map((event: any) => (
            <div key={event.id} className="group relative glass rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden hover:border-purple-500/40 transition-all duration-700 hover:-translate-y-2">
              <div className="flex flex-col md:flex-row h-full">
                <div className="relative w-full md:w-2/5 h-64 md:h-auto bg-[#0a0a1e] overflow-hidden">
                   <img 
                     src="/event-default.png" 
                     alt={event.name}
                     className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-110 group-hover:opacity-100 transition-all duration-1000"
                   />
                   <div className="absolute inset-0 bg-gradient-to-r from-[#030014] via-transparent to-transparent hidden md:block"></div>
                </div>
                
                <div className="flex-1 p-10 space-y-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                       <span className="px-3 py-1 bg-purple-600/20 text-purple-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-purple-600/30">
                         {event.remainingTickets} Available
                       </span>
                       <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">#{event.id.slice(0, 5)}</span>
                    </div>
                    <h2 className="text-4xl font-black text-white group-hover:text-cyan-400 transition-colors tracking-tighter uppercase italic">
                      {event.name}
                    </h2>
                    <p className="text-slate-500 text-xs font-bold leading-relaxed uppercase line-clamp-2">
                      {event.description}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6 py-6 border-y border-white/5">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-black text-slate-600 tracking-widest">Schedule</span>
                      <p className="text-sm font-black text-slate-300 uppercase italic">
                        {new Date(event.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-black text-slate-600 tracking-widest">Location</span>
                      <p className="text-sm font-black text-slate-300 uppercase italic line-clamp-1">{event.venue}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-black text-cyan-400 tracking-widest">Starting Price</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-white italic">₹{event.currentPrice}</span>
                      </div>
                    </div>
                    
                    <Link 
                      href={`/events/${event.id}`}
                      className="flex items-center justify-center h-16 w-16 rounded-2xl bg-white text-black hover:bg-cyan-500 hover:text-white transition-all duration-300"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
