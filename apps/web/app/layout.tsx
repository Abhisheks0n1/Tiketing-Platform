import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Link from "next/link";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "TicketFlow | Event Ticketing Platform",
  description: "Real-time ticket booking with dynamic pricing and secure transactions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#030014] text-white`}>
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
          <div className="max-w-7xl mx-auto glass rounded-[2rem] px-8 py-4 flex justify-between items-center border border-white/10">
            <Link href="/" className="group flex items-center gap-3">
              <div className="h-12 w-12 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic">
                Ticket<span className="text-purple-500">Flow</span>
              </span>
            </Link>
            
            <div className="hidden md:flex items-center gap-10">
              <Link href="/events" className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors">Events</Link>
              <Link href="/my-bookings" className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors">My Bookings</Link>
              <Link 
                href="/events" 
                className="bg-purple-600 text-white px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-purple-500 transition-all shadow-lg shadow-purple-500/30"
              >
                Get Tickets
              </Link>
            </div>
          </div>
        </nav>
        
        <main className="max-w-7xl mx-auto pt-32 pb-20 px-6 lg:px-12 min-h-screen">
          {children}
        </main>

        <footer className="py-20 border-t border-white/5 bg-[#030014]/80 backdrop-blur-xl">
           <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 justify-between items-center gap-10">
              <div className="space-y-4">
                 <h4 className="text-xl font-black uppercase italic">TicketFlow</h4>
                 <p className="text-slate-500 text-sm max-w-xs font-medium">The intelligent ticketing infrastructure for the next generation of live entertainment.</p>
              </div>
              <div className="flex justify-start md:justify-end gap-12">
                 <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase text-slate-600 tracking-widest">Platform</span>
                    <div className="flex flex-col gap-2">
                       <span className="text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer">Events</span>
                       <span className="text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer">Bookings</span>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase text-slate-600 tracking-widest">Legal</span>
                    <div className="flex flex-col gap-2">
                       <span className="text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer">Privacy</span>
                       <span className="text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer">Terms</span>
                    </div>
                 </div>
              </div>
           </div>
        </footer>
      </body>
    </html>
  );
}
