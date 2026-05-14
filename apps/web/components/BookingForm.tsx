"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createBooking } from "../app/actions/booking";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface BookingFormProps {
  eventId: string;
  initialPrice: string;
  remainingTickets: number;
}

export default function BookingForm({
  eventId,
  initialPrice,
  remainingTickets,
}: BookingFormProps) {
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(initialPrice);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const pollPrice = async () => {
      try {
        const res = await fetch(`${API_URL}/events/${eventId}`);
        if (res.ok) {
          const data = await res.json();
          setPrice(data.currentPrice);
        }
      } catch (e) {
        console.error("Price poll failed", e);
      }
    };

    const interval = setInterval(pollPrice, 30000);
    return () => clearInterval(interval);
  }, [eventId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const result = await createBooking({ eventId, email, quantity });

      if (result.success) {
        router.push(`/bookings/success?id=${result.id}`);
      } else {
        setMessage(result.error || "Booking failed");
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass p-6 lg:p-10 rounded-[2rem] lg:rounded-[3rem] border border-white/5 shadow-2xl space-y-8 lg:space-y-10 animate-in relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
      
      <div className="text-center space-y-2 lg:space-y-3">
        <h3 className="text-2xl lg:text-3xl font-black text-white tracking-tighter uppercase italic">Reserve Spot</h3>
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Immediate Confirmation</p>
      </div>

      <div className="bg-white/5 p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] border border-white/5 flex items-center justify-between group hover:border-indigo-500/20 transition-all">
        <span className="text-slate-500 font-black uppercase tracking-widest text-[10px]">Total Fare</span>
        <div className="text-right">
          <span className="text-4xl lg:text-5xl font-black text-white tracking-tighter italic">₹{(Number(price) * quantity).toFixed(2)}</span>
          <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest mt-1">{quantity} x ₹{price}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Customer Email</label>
          <input
            type="email"
            required
            placeholder="name@email.com"
            className="w-full px-6 py-5 rounded-[2rem] border-2 border-white/5 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none bg-white/5 text-white font-bold"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">No. of Tickets</label>
          <div className="flex items-center gap-6 bg-white/5 p-2 rounded-[2rem] border-2 border-white/5">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="h-12 w-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center font-black text-white transition-all active:scale-90"
            >
              -
            </button>
            <span className="flex-1 text-center font-black text-3xl text-white italic">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(Math.min(remainingTickets, quantity + 1))}
              className="h-12 w-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center font-black text-white transition-all active:scale-90"
            >
              +
            </button>
          </div>
        </div>

        {message && (
          <div className="p-5 bg-red-500/10 text-red-400 rounded-3xl text-sm font-black border border-red-500/20 animate-in uppercase tracking-tight">
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || remainingTickets === 0}
          className="w-full bg-white text-black hover:bg-indigo-500 hover:text-white font-black py-6 rounded-[2.5rem] shadow-2xl shadow-white/5 transition-all transform active:scale-95 disabled:opacity-30 disabled:scale-100 uppercase tracking-widest text-sm italic"
        >
          {loading ? "Processing..." : remainingTickets === 0 ? "Sold Out" : "Confirm Booking"}
        </button>

        <p className="text-[10px] text-center text-slate-500 font-black uppercase tracking-widest">
          * Price fluctuates with market demand
        </p>
      </form>
    </div>
  );
}
