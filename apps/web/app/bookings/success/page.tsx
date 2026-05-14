import Link from "next/link";
import { Suspense } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function getBooking(id: string) {
  try {
    const res = await fetch(`${API_URL}/bookings?id=${id}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data.find((b: any) => b.id === id);
  } catch (e) {
    return null;
  }
}

function SuccessContent({ booking }: { booking: any }) {
  if (!booking) return (
    <div className="text-center py-32">
      <h1 className="text-4xl font-black text-white uppercase italic">Booking not found</h1>
      <Link href="/events" className="text-indigo-400 font-bold uppercase mt-8 block">Back to Browse</Link>
    </div>
  );

  return (
    <div className="text-center animate-in py-20 lg:py-32">
      <div className="flex justify-center mb-12">
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 animate-pulse"></div>
          <div className="relative h-32 w-32 bg-emerald-500 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/40 animate-success">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      </div>
      
      <h1 className="text-6xl lg:text-8xl font-black mb-8 tracking-tighter text-white uppercase italic text-glow">
        Booking <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Confirmed.</span>
      </h1>
      
      <p className="text-xl text-slate-500 mb-16 max-w-lg mx-auto font-bold uppercase italic tracking-tight">
        "Your transaction was successful. Your digital ticket is now available in your history."
      </p>
      
      <div className="max-w-2xl mx-auto glass p-10 lg:p-16 rounded-[3.5rem] border border-white/10 shadow-2xl mb-16 relative overflow-hidden group space-y-12">
          <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500 group-hover:w-full transition-all duration-700 opacity-10"></div>
          
          <div className="grid grid-cols-2 gap-10 text-left">
            <div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] block mb-2">Event</span>
              <span className="text-2xl font-black text-white uppercase italic">{booking.event.name}</span>
            </div>
            <div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] block mb-2">Quantity</span>
              <span className="text-2xl font-black text-white italic">{booking.quantity} Tickets</span>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex justify-between items-end">
            <div className="text-left">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] block mb-2">Price Paid (Total)</span>
              <span className="text-5xl font-black text-emerald-400 italic">₹{(Number(booking.pricePaid) * booking.quantity).toFixed(2)}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] block mb-2">Current Market Value</span>
              <span className="text-2xl font-black text-white opacity-40 italic">₹{booking.event.currentPrice} / tkt</span>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 text-left">
             <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] block mb-2">Reservation ID</span>
             <span className="text-xl font-black text-white font-mono opacity-60">{booking.id}</span>
          </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
        <Link 
          href="/my-bookings" 
          className="w-full sm:w-auto bg-white text-black px-16 py-7 rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl hover:bg-indigo-500 hover:text-white transition-all transform hover:-translate-y-1 italic"
        >
          View My Ticket
        </Link>
        <Link 
          href="/events" 
          className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-colors"
        >
          Back to Browse
        </Link>
      </div>
    </div>
  );
}

export default async function SuccessPage({ searchParams }: { searchParams: { id?: string } }) {
  const { id } = await searchParams;
  const booking = id ? await getBooking(id) : null;
  
  return (
    <Suspense fallback={<div className="text-center py-32 text-white font-black animate-pulse">VERIFYING TRANSACTION...</div>}>
      <SuccessContent booking={booking} />
    </Suspense>
  );
}
