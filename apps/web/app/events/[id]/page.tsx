import { notFound } from "next/navigation";
import BookingForm from "../../../components/BookingForm";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function getEvent(id: string) {
  try {
    const res = await fetch(`${API_URL}/events/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error("Failed to fetch event");
    }
    return res.json();
  } catch (e) {
    console.error(e);
    return null;
  }
}

export default async function EventDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const event = await getEvent(id);

  if (!event) {
    notFound();
  }

  return (
    <div className="animate-in space-y-12 lg:space-y-20 pb-32">
      {/* Event Header */}
      <div className="relative h-[400px] lg:h-[600px] rounded-[2rem] lg:rounded-[4rem] overflow-hidden shadow-2xl border border-white/10 group">
        <img 
          src="/event-default.png" 
          alt={event.name}
          className="absolute inset-0 w-full h-full object-cover opacity-50 scale-100 group-hover:scale-110 transition-transform duration-[20s]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-[#030014]/40 to-transparent"></div>
        
        <div className="relative h-full flex flex-col justify-end p-6 lg:p-20 space-y-6 lg:space-y-10">
          <div className="flex flex-wrap gap-2 lg:gap-4">
            <span className="bg-indigo-600 px-4 py-1.5 lg:px-6 lg:py-2 rounded-xl text-[10px] lg:text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-500/30">
              Active Now
            </span>
            <span className="bg-white/10 backdrop-blur-xl border border-white/10 px-4 py-1.5 lg:px-6 lg:py-2 rounded-xl text-[10px] lg:text-xs font-black uppercase tracking-widest text-cyan-400">
              {event.remainingTickets} Left
            </span>
          </div>
          
          <h1 className="text-5xl lg:text-[7rem] font-black tracking-tighter leading-[0.9] text-white uppercase italic text-glow break-words">
            {event.name}
          </h1>
          
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-12 text-sm lg:text-lg font-black uppercase italic tracking-widest text-slate-300">
            <div className="flex items-center gap-3">
              <span className="text-indigo-500 text-xs">DATE</span>
              {new Date(event.date).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-indigo-500 text-xs">VENUE</span>
              <span className="truncate max-w-[200px] lg:max-w-none">{event.venue}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20 items-start">
        <div className="lg:col-span-2 space-y-12 lg:space-y-20">
          <section className="glass p-8 lg:p-16 rounded-[2.5rem] lg:rounded-[4rem] border border-white/10 shadow-2xl relative overflow-hidden">
            <h2 className="text-2xl lg:text-4xl font-black mb-6 lg:mb-10 text-white uppercase italic tracking-tight flex items-center gap-4 lg:gap-6">
              <span className="h-8 lg:h-12 w-2 lg:w-3 bg-indigo-600 rounded-full"></span>
              About the Event
            </h2>
            <p className="text-lg lg:text-2xl text-slate-400 leading-relaxed font-black uppercase italic tracking-tight">
              "{event.description}"
            </p>
          </section>

          <section className="glass p-8 lg:p-16 rounded-[2.5rem] lg:rounded-[4rem] border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 lg:p-12 opacity-10">
               <div className="h-20 w-20 lg:h-32 lg:w-32 bg-cyan-500 rounded-full blur-2xl"></div>
            </div>
            
            <h2 className="text-3xl lg:text-5xl font-black mb-10 lg:mb-16 tracking-tighter uppercase italic leading-none text-white">
              Pricing <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400 font-black">Information</span>
            </h2>
            
            <div className="space-y-8 lg:space-y-12 relative">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 lg:p-10 bg-white/5 rounded-3xl border border-white/10 gap-4">
                <div className="space-y-1">
                  <span className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] block">Base Price</span>
                  <p className="text-sm lg:text-lg font-black uppercase italic text-slate-300">Standard ticket cost</p>
                </div>
                <span className="text-4xl lg:text-6xl font-black tracking-tighter italic text-white">₹{event.breakdown.basePrice}</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-10">
                {[
                  { name: 'Schedule factor', key: 'time', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
                  { name: 'Market demand', key: 'demand', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
                  { name: 'Ticket availability', key: 'inventory', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10' }
                ].map((rule) => {
                  const data = event.breakdown.rules[rule.key];
                  const isActive = data.adjustment > 0;
                  return (
                    <div key={rule.key} className={`p-8 rounded-[2rem] lg:rounded-[3rem] border transition-all duration-500 ${isActive ? 'bg-indigo-500/10 border-indigo-500/30 scale-[1.02] shadow-[0_0_30px_rgba(99,102,241,0.1)]' : 'bg-white/5 border-white/5 opacity-40'}`}>
                      <div className="flex items-center justify-between mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${isActive ? 'text-indigo-400' : 'text-slate-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d={rule.icon} />
                        </svg>
                        <div className={`px-3 py-1 rounded-lg text-[10px] font-black ${isActive ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-600'}`}>
                          Impact: {(data.weight * 100).toFixed(0)}%
                        </div>
                      </div>
                      <h3 className="font-black text-xl mb-2 uppercase italic tracking-tighter text-white">{rule.name}</h3>
                      <p className={`text-4xl lg:text-5xl font-black tracking-tighter ${isActive ? 'text-indigo-400' : 'text-slate-700'}`}>
                        +{ (data.adjustment * 100).toFixed(0) }%
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-8 lg:pt-12 border-t border-white/10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 lg:gap-12">
                <div className="space-y-4 max-w-md">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-cyan-500 animate-pulse"></span>
                    <span className="text-cyan-400 font-black uppercase tracking-[0.2em] text-[10px]">Real-time system active</span>
                  </div>
                  <p className="text-slate-500 text-[10px] font-bold uppercase leading-relaxed tracking-widest">
                    Prices are automatically calculated within set bounds: <br className="hidden sm:block" />
                    Min ₹{event.priceFloor} — Max ₹{event.priceCeiling}.
                  </p>
                </div>
                <div className="text-left lg:text-right w-full lg:w-auto">
                  <span className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] block mb-2 lg:mb-4">Current Unit Price</span>
                  <span className="text-6xl lg:text-8xl font-black text-white tracking-tighter leading-tight italic text-glow block">
                    ₹{event.currentPrice}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-1 sticky top-32">
          <BookingForm 
            eventId={event.id} 
            initialPrice={event.currentPrice} 
            remainingTickets={event.remainingTickets} 
          />
        </div>
      </div>
    </div>
  );
}
