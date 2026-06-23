
"use client";

import { useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { saveEvent, RSVPEvent } from "@/lib/store";
import { v4 as uuidv4 } from 'uuid';

export default function CreateEventPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const templateId = params.templateId as string;
  const templateName = searchParams.get('templateName') || 'Classic';

  const [formData, setFormData] = useState({
    title: "Our Wedding",
    coupleNames: "Elena & Julian",
    date: "2024-09-24",
    time: "16:00",
    venue: "Villa del Balbianello",
    location: "Lake Como, Italy",
    dressCode: "Black Tie",
    description: "Together with their families, they request the pleasure of your company as they celebrate their wedding day."
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eventId = uuidv4().slice(0, 8);
    const newEvent: RSVPEvent = {
      id: eventId,
      templateId,
      ...formData,
      responses: []
    };
    saveEvent(newEvent);
    router.push(`/rsvp/${eventId}?new=true`);
  };

  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-16 relative">
          <a href="/" className="absolute left-0 top-0 text-gold text-xs font-bold uppercase tracking-widest hover:underline hidden md:block">
            ← Gallery
          </a>
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Personalize Your Invitation</span>
          <h1 className="font-serif text-4xl md:text-6xl font-light mb-4">Design: <span className="italic text-gold">{templateName}</span></h1>
          <p className="text-foreground/60 italic">Fill in the details to create your unique digital invitation.</p>
        </header>

        <form onSubmit={handleSubmit} className="glass rounded-[40px] p-8 md:p-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Event Title</label>
              <input 
                required
                type="text" 
                className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Couple Names</label>
              <input 
                required
                type="text" 
                className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                value={formData.coupleNames}
                onChange={(e) => setFormData({...formData, coupleNames: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Date</label>
              <input 
                required
                type="date" 
                className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Time</label>
              <input 
                required
                type="time" 
                className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Venue Name</label>
              <input 
                required
                type="text" 
                className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                value={formData.venue}
                onChange={(e) => setFormData({...formData, venue: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Location (City, Country)</label>
              <input 
                required
                type="text" 
                className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Dress Code</label>
            <input 
              required
              type="text" 
              className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
              value={formData.dressCode}
              onChange={(e) => setFormData({...formData, dressCode: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Event Description</label>
            <textarea 
              rows={4}
              className="w-full bg-white/50 border border-gold/20 rounded-xl px-4 py-3 outline-none focus:border-gold transition-colors"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-gold text-white py-5 rounded-2xl font-bold uppercase tracking-widest hover:brightness-110 active:scale-[0.98] transition-all shadow-xl text-lg"
          >
            Create Invitation
          </button>
        </form>
      </div>
    </div>
  );
}
