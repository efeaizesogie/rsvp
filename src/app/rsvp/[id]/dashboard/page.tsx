
"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { getEvent, RSVPEvent } from "@/lib/store";

export default function DashboardPage() {
  const params = useParams();
  const eventId = params.id as string;
  const [event, setEvent] = useState<RSVPEvent | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setEvent(getEvent(eventId));
  }, [eventId]);

  if (!mounted) return null;

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="font-serif text-3xl mb-4">Event Not Found</h1>
          <a href="/" className="text-gold hover:underline">Back to Gallery</a>
        </div>
      </div>
    );
  }

  const attending = event.responses.filter(r => r.attendance === 'attending');
  const declined = event.responses.filter(r => r.attendance === 'declined');
  const totalGuests = attending.reduce((acc, r) => acc + r.guests, 0);

  return (
    <div className="min-h-screen bg-background p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="font-serif text-4xl md:text-5xl mb-2">{event.coupleNames}</h1>
            <p className="text-foreground/60">{new Date(event.date).toLocaleDateString()} — {event.venue}</p>
          </div>
          <div className="flex gap-4">
            <div className="glass px-6 py-3 rounded-2xl text-center">
              <span className="block text-[10px] uppercase tracking-widest text-gold font-bold">Attending</span>
              <span className="text-2xl font-serif">{attending.length} <span className="text-sm text-foreground/40">({totalGuests} guests)</span></span>
            </div>
            <div className="glass px-6 py-3 rounded-2xl text-center">
              <span className="block text-[10px] uppercase tracking-widest text-gold font-bold">Declined</span>
              <span className="text-2xl font-serif">{declined.length}</span>
            </div>
          </div>
        </header>

        <div className="glass rounded-[32px] overflow-hidden border border-white/20 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-gold font-bold">Guest Name</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-gold font-bold">Status</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-gold font-bold">Guests</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-gold font-bold">Dietary</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-gold font-bold">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {event.responses.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-foreground/40 italic">
                      No responses yet. Share your invitation to start collecting them!
                    </td>
                  </tr>
                ) : (
                  event.responses.map((response) => (
                    <tr key={response.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium">{response.name}</div>
                        <div className="text-xs text-foreground/40">{response.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          response.attendance === 'attending' 
                            ? 'bg-green-500/10 text-green-500' 
                            : 'bg-red-500/10 text-red-500'
                        }`}>
                          {response.attendance}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-serif">{response.guests}</td>
                      <td className="px-6 py-4 text-sm opacity-70">{response.dietary || '—'}</td>
                      <td className="px-6 py-4 text-sm opacity-70 max-w-xs">{response.message || '—'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <a 
            href={`/rsvp/${eventId}`}
            className="text-gold text-xs font-bold uppercase tracking-widest hover:underline"
          >
            ← Back to Invitation
          </a>
        </div>
      </div>
    </div>
  );
}
