"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { getEvent, addResponse, RSVPEvent } from "@/lib/store";
import { v4 as uuidv4 } from 'uuid';

export default function RSVPPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const isNew = searchParams.get('new') === 'true';
  const eventId = params.id as string;
  
  const [mounted, setMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [event, setEvent] = useState<RSVPEvent | null>(null);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attendance: "attending" as 'attending' | 'declined',
    guests: "1",
    dietary: "",
    message: ""
  });

  useEffect(() => {
    setMounted(true);
    const loadedEvent = getEvent(eventId);
    if (loadedEvent) {
      setEvent(loadedEvent);
      
      const target = new Date(`${loadedEvent.date}T${loadedEvent.time}`);
      const interval = setInterval(() => {
        const now = new Date();
        const difference = target.getTime() - now.getTime();
        
        if (difference > 0) {
          const d = Math.floor(difference / (1000 * 60 * 60 * 24));
          const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
          const s = Math.floor((difference % (1000 * 60)) / 1000);
          setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
        } else {
          setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [eventId]);

  if (!mounted) return null;

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="font-serif text-3xl mb-4">Invitation Not Found</h1>
          <a href="/" className="text-gold hover:underline">Back to Gallery</a>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addResponse(eventId, {
      id: uuidv4(),
      ...formData,
      guests: parseInt(formData.guests),
      timestamp: new Date().toISOString()
    });
    setSubmitted(true);
  };

    const coupleNamesMatch = event.coupleNames.match(/(.*?)(?:\s*&\s*|\s+and\s+)(.*)/i);
    const firstName = coupleNamesMatch ? coupleNamesMatch[1] : event.coupleNames;
    const secondName = coupleNamesMatch ? coupleNamesMatch[2] : '';

  return (
    <div className="min-h-screen bg-[#fbfaf8] text-[#1a1a1a] selection:bg-accent/30 font-sans">
      {/* Background Decor */}
      <div 
        className="fixed inset-0 opacity-20 pointer-events-none bg-cover bg-center z-0" 
        style={{ backgroundImage: "url('/rsvp-bg.png')" }}
      />
      
      <main className="relative z-10 flex flex-col items-center justify-center px-6 py-20">
        {isNew && !submitted && (
          <div className="mb-8 p-4 bg-gold/10 border border-gold/20 rounded-2xl text-center animate-fade-in max-w-2xl w-full">
            <p className="text-gold font-medium mb-2">✨ Your invitation is ready!</p>
            <p className="text-xs opacity-70">Share this URL with your guests to collect RSVPs.</p>
          </div>
        )}

        {/* Invitation Card */}
        <div className="w-full max-w-2xl glass rounded-[40px] overflow-hidden shadow-2xl border border-white/40">
          <div className="p-12 md:p-20 text-center">
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-8 block animate-fade-in">
              You are cordially invited
            </span>
            
            <h1 className="font-serif text-5xl md:text-7xl font-light mb-6 text-foreground tracking-tight">
              {firstName} {secondName && <><span className="text-gold font-script text-6xl md:text-8xl">&</span> {secondName}</>}
            </h1>
            
            <div className="flex justify-center gap-6 mb-8 text-gold/60 font-serif italic text-sm">
              <div className="flex flex-col">
                <span className="text-2xl font-light text-gold">{timeLeft.days}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold">Days</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-light text-gold">{timeLeft.hours}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold">Hrs</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-light text-gold">{timeLeft.minutes}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold">Min</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-light text-gold">{timeLeft.seconds}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold">Sec</span>
              </div>
            </div>

            <div className="h-px w-24 bg-gold/30 mx-auto mb-8" />
            
            <p className="text-lg md:text-xl text-foreground/70 mb-12 font-light leading-relaxed max-w-md mx-auto">
              {event.description}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">When</span>
                <span className="font-serif text-xl italic">{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                <span className="text-xs opacity-60">at {event.time}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Where</span>
                <span className="font-serif text-xl italic">{event.venue}</span>
                <span className="text-xs opacity-60">{event.location}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Dress Code</span>
                <span className="font-serif text-xl italic">{event.dressCode}</span>
                <span className="text-xs opacity-60">Elegant & Formal</span>
              </div>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="text-left space-y-6 animate-slide-up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Will you attend?</label>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, attendance: "attending"})}
                      className={`flex-1 py-3 rounded-xl border transition-all ${formData.attendance === 'attending' ? 'bg-gold text-white border-gold' : 'bg-white/50 border-gold/20 hover:border-gold'}`}
                    >
                      Joyfully Attend
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, attendance: "declined"})}
                      className={`flex-1 py-3 rounded-xl border transition-all ${formData.attendance === 'declined' ? 'bg-gold text-white border-gold' : 'bg-white/50 border-gold/20 hover:border-gold'}`}
                    >
                      Regretfully Decline
                    </button>
                  </div>
                </div>

                {formData.attendance === 'attending' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Number of Guests</label>
                      <select 
                        className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                        value={formData.guests}
                        onChange={(e) => setFormData({...formData, guests: e.target.value})}
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Dietary Restrictions</label>
                      <input 
                        type="text" 
                        className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                        placeholder="None, Vegan, etc."
                        value={formData.dietary}
                        onChange={(e) => setFormData({...formData, dietary: e.target.value})}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Message to the Couple (Optional)</label>
                  <textarea 
                    rows={3}
                    className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                    placeholder="Leave a sweet note..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-gold text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:brightness-110 active:scale-[0.98] transition-all shadow-lg"
                >
                  Confirm RSVP
                </button>
              </form>
            ) : (
              <div className="animate-fade-in space-y-6 py-12">
                <div className="h-20 w-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="font-serif text-4xl italic">Thank You, {formData.name.split(' ')[0]}!</h2>
                <p className="text-foreground/60 max-w-sm mx-auto mb-8">
                  {formData.attendance === 'attending' 
                    ? `We are delighted to have you celebrate this special day with us. See you in ${event.location}!` 
                    : "We're sorry you can't make it, but we appreciate you letting us know. You'll be missed!"}
                </p>
                <div className="flex flex-col gap-4">
                  <a 
                    href={`/rsvp/${eventId}/dashboard`}
                    className="bg-gold text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all text-center"
                  >
                    View Guest List
                  </a>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-gold text-[10px] font-bold uppercase tracking-widest hover:underline"
                  >
                    Edit your response
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <p className="mt-12 text-[10px] uppercase tracking-[0.5em] text-gold/40 font-bold">
          The Digital RSVP Experience
        </p>
      </main>

      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        .animate-slide-up {
          animation: slide-up 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
