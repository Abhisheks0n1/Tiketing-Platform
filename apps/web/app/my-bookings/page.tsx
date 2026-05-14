"use client";

import { useState } from "react";

export default function MyBookingsPage() {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`${API_URL}/bookings?userEmail=${email}`);
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-16 animate-in">
      <div className="text-center space-y-6">
        <h1 className="text-7xl font-black tracking-tighter text-white uppercase italic">Digital Passes</h1>
        <p className="text-slate-500 max-w-lg mx-auto font-bold uppercase tracking-widest text-xs">Verify your reservations instantly</p>
      </div>

      <div className="glass p-10 rounded-[3.5rem] border border-white/5 shadow-2xl">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 relative">
            <input
              type="email"
              required
              placeholder="Enter your email address..."
              className="w-full pl-14 pr-8 py-6 rounded-[2.5rem] border-2 border-white/5 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none bg-white/5 text-white font-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-12 py-6 bg-white text-black hover:bg-indigo-500 hover:text-white font-black rounded-[2.5rem] shadow-xl transition-all active:scale-95 disabled:opacity-30 uppercase tracking-widest text-sm"
          >
            {loading ? "Verifying..." : "Access History"}
          </button>
        </form>
      </div>

      {searched && (
        <div className="space-y-8">
          {bookings.length === 0 ? (
            <div className="text-center py-24 glass rounded-[3.5rem] border-2 border-dashed border-white/5">
               <p className="text-slate-500 font-black uppercase tracking-widest text-sm">No reservations found for this email.</p>
            </div>
          ) : (
            <div className="grid gap-10">
              {bookings.map((booking: any) => (
                <div key={booking.id} className="group flex flex-col md:flex-row overflow-hidden rounded-[3.5rem] border border-white/5 bg-white/5 shadow-2xl hover:border-indigo-500/30 transition-all duration-500">
                  <div className="w-full md:w-20 bg-white flex items-center justify-center p-6 md:p-0">
                     <span className="md:-rotate-90 text-black font-black text-[10px] uppercase tracking-[0.3em] whitespace-nowrap">
                       ADMIT ONE • {booking.id.slice(0, 8)}
                     </span>
                  </div>
                  
                  <div className="flex-1 p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-center">
                    <div className="lg:col-span-1 space-y-2">
                      <span className="text-[10px] uppercase font-black text-indigo-400 tracking-widest">Event</span>
                      <h3 className="font-black text-3xl text-white leading-none tracking-tighter uppercase italic">{booking.event.name}</h3>
                    </div>
                    
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase font-black text-slate-500 tracking-widest">Capacity</span>
                      <p className="font-black text-3xl text-slate-200 tracking-tighter italic">{booking.quantity} TKT</p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] uppercase font-black text-slate-500 tracking-widest">Paid Total</span>
                      <p className="font-black text-3xl text-emerald-400 tracking-tighter italic">₹{(Number(booking.pricePaid) * booking.quantity).toFixed(2)}</p>
                    </div>

                    <div className="text-right">
                      <div className="inline-flex flex-col items-end">
                        <span className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-1">Market Value</span>
                        <p className="font-black text-3xl text-white tracking-tighter italic">₹{booking.event.currentPrice}</p>
                        {Number(booking.event.currentPrice) > Number(booking.pricePaid) && (
                          <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mt-2 bg-emerald-400/10 px-2 py-1 rounded-md">
                            ↑ Savings: ₹{(Number(booking.event.currentPrice) - Number(booking.pricePaid)).toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-10 bg-white/5 border-t md:border-t-0 md:border-l border-white/5 border-dashed flex items-center justify-center">
                     <div className="h-28 w-28 bg-white rounded-3xl flex items-center justify-center p-3 group-hover:rotate-6 transition-transform">
                        <div className="w-full h-full bg-black rounded-xl opacity-80 grid grid-cols-4 grid-rows-4 gap-1 p-1">
                           {[...Array(16)].map((_, i) => (
                             <div key={i} className={`rounded-sm ${Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'}`}></div>
                           ))}
                        </div>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
