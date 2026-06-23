"use client";

import { useEffect, useState, useRef } from "react";
import "./maison.css";
import data from "./data.json";

export default function MaisonDoreeDemo() {
  const [isMuted, setIsMuted] = useState(true);
  const [showIntro, setShowIntro] = useState(true);
  const [introStep, setIntroStep] = useState(0); // 0: Monogram/Envelope, 1: Animation
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const introVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const weddingDate = new Date(data.date).getTime();
      const now = new Date().getTime();
      const distance = weddingDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleStart = () => {
    setIntroStep(1);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      setIsMuted(false);
    }
  };

  const handleVideoEnd = () => {
    setShowIntro(false);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play();
        setIsMuted(false);
      } else {
        audioRef.current.pause();
        setIsMuted(true);
      }
    }
  };

  return (
    <div id="root" className="maison-template min-h-screen">
      <audio ref={audioRef} src="/assets/maison-doree/bg-music.mp3" loop></audio>

      {/* Intro Transition */}
      {showIntro && (
        <div className="maison-intro-overlay" onClick={introStep === 0 ? handleStart : undefined}>
          {introStep === 0 ? (
            <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#fbfaf8]">
              <img src="/assets/maison-doree/envelope-poster.jpg" alt="Envelope" className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <img src="/assets/maison-doree/monogram.png" alt="Monogram" className="w-32 md:w-48 opacity-90" />
              </div>
            </div>
          ) : (
            <video 
              ref={introVideoRef}
              onEnded={handleVideoEnd}
              className="maison-intro-video"
              src="/assets/maison-doree/envelope-video.mp4"
              poster="/assets/maison-doree/envelope-poster.jpg"
              playsInline
              autoPlay
              muted={false}
            />
          )}
        </div>
      )}

      <main className={`transition-opacity duration-1000 ${showIntro ? 'opacity-0' : 'opacity-100'}`}>
        {/* Section 1: Hero */}
        <section className="relative h-screen flex flex-col items-center overflow-hidden">
           <img src="/assets/maison-doree/intro-poster.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
           <div className="absolute inset-0 bg-black/5"></div>
           
           <div className="relative z-10 pt-32 md:pt-44 text-center px-6">
              <h1 className="font-display font-normal text-6xl md:text-7xl mb-5 text-lime-900 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                {data.couple.bride} & {data.couple.groom}
              </h1>
              
              <div className="flex items-center justify-center gap-6 mt-8">
                 <div className="flex items-center gap-2">
                    <div className="maison-divider"></div>
                    <span className="uppercase tracking-[0.3em] text-[10px] text-white drop-shadow-md">July</span>
                    <div className="maison-divider"></div>
                 </div>
                 <span className="font-body text-4xl md:text-5xl font-light text-white drop-shadow-md">23</span>
                 <div className="flex items-center gap-2">
                    <div className="maison-divider"></div>
                    <span className="uppercase tracking-[0.3em] text-[10px] text-white drop-shadow-md">2026</span>
                    <div className="maison-divider"></div>
                 </div>
              </div>
           </div>

           <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
              <span className="uppercase tracking-[0.4em] text-[9px] text-white/80">Keep Scrolling</span>
              <div className="w-px h-12 bg-white/40 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-bounce-slow"></div>
              </div>
           </div>
        </section>

        {/* Section 2: Welcome Video */}
        <section className="py-24 md:py-32 px-6 text-center">
            <h2 className="section-title italic">Welcome to our wedding</h2>
            <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl relative aspect-[9/16] md:aspect-video mt-12">
              <video autoPlay loop muted playsInline className="w-full h-full object-cover" src="/assets/maison-doree/intro-video.mp4" />
            </div>
        </section>

        {/* Section 3: Countdown */}
        <section className="relative py-28 px-6 overflow-hidden">
           <img src="/assets/maison-doree/column-left.png" alt="" className="absolute h-full w-auto max-w-none left-[-8%] top-[-1%] pointer-events-none opacity-40 md:opacity-100" />
           <img src="/assets/maison-doree/column-right.png" alt="" className="absolute h-full w-auto max-w-none right-[-8%] top-[-1%] pointer-events-none opacity-40 md:opacity-100" />
           
           <div className="max-w-xl mx-auto text-center relative z-10">
              <p className="uppercase tracking-[0.4em] text-[10px] mb-12">Countdown to the big day</p>
              <div className="flex items-center justify-between">
                 <div className="flex flex-col items-center flex-1">
                    <span className="text-4xl md:text-5xl font-light mb-2">{timeLeft.days}</span>
                    <span className="uppercase tracking-[0.2em] text-[9px] text-maison-text/60">Days</span>
                 </div>
                 <div className="w-px h-8 bg-black/10"></div>
                 <div className="flex flex-col items-center flex-1">
                    <span className="text-4xl md:text-5xl font-light mb-2">{timeLeft.hours}</span>
                    <span className="uppercase tracking-[0.2em] text-[9px] text-maison-text/60">Hours</span>
                 </div>
                 <div className="w-px h-8 bg-black/10"></div>
                 <div className="flex flex-col items-center flex-1">
                    <span className="text-4xl md:text-5xl font-light mb-2">{timeLeft.minutes}</span>
                    <span className="uppercase tracking-[0.2em] text-[9px] text-maison-text/60">Minutes</span>
                 </div>
              </div>
           </div>
        </section>

        {/* Section 4: The Celebrations */}
        <section className="py-32 px-6">
           <div className="max-w-3xl mx-auto space-y-32">
              {/* Event 1: Welcome Brunch */}
              <div className="relative">
                 <div className="relative z-10 flex justify-center -mb-8">
                    <img src="/assets/maison-doree/yacht.png" alt="" className="w-40 md:w-52 h-auto" />
                 </div>
                 <div className="maison-card text-center pt-16">
                    <h2 className="section-title !text-4xl !mb-4">Welcome Cruise</h2>
                    <p className="uppercase tracking-[0.3em] text-[10px] text-gold mb-6">Saturday, July 22nd · 4:00 PM</p>
                    <p className="text-sm italic text-maison-text/60 max-w-md mx-auto leading-relaxed">
                       A sunset cruise along the Seine to kick off our wedding weekend celebrations.
                    </p>
                    <div className="mt-8">
                       <p className="text-[11px] font-bold tracking-widest uppercase">Location</p>
                       <p className="text-sm text-maison-text/50 mt-1">Port de la Conférence, Paris</p>
                    </div>
                 </div>
              </div>

              {/* Event 2: The Wedding */}
              <div className="relative">
                 <div className="relative z-10 flex justify-center -mb-10">
                    <img src="/assets/maison-doree/peninsula.png" alt="" className="w-40 md:w-52 h-auto" />
                 </div>
                 <div className="maison-card text-center pt-16">
                    <h2 className="section-title !text-4xl !mb-4">Wedding Celebration</h2>
                    <p className="uppercase tracking-[0.3em] text-[10px] text-gold mb-6">Sunday, July 23rd · 5:30 PM</p>
                    <p className="text-sm italic text-maison-text/60 max-w-md mx-auto leading-relaxed">
                       Please join us for our wedding ceremony followed by a night of dinner and dancing.
                    </p>
                    <div className="mt-8">
                       <p className="text-[11px] font-bold tracking-widest uppercase">Venue</p>
                       <p className="text-sm text-maison-text/50 mt-1">St. Regis Hotel, Paris</p>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Section 5: Itinerary (The Curtains) */}
        <section className="relative py-44 overflow-hidden">
           {/* Curtains */}
           <img src="/assets/maison-doree/curtain-left.png" alt="" className="curtain w-[50%] md:w-[32%] top-[2%] left-[5%] rotate-[-0.1deg]" />
           <img src="/assets/maison-doree/curtain-center.png" alt="" className="curtain w-[68%] md:w-[50%] left-[50%] -translate-x-1/2 top-[2.2%] rotate-[-0.8deg] z-40" />
           <img src="/assets/maison-doree/curtain-right.png" alt="" className="curtain w-[50%] md:w-[32%] top-[2%] right-[5%] rotate-[0.5deg]" />
           
           <div className="relative z-20 max-w-[280px] mx-auto pt-32 md:pt-44">
              <h2 className="font-display text-4xl text-center mb-16 italic">Wedding Weekend Itinerary</h2>
              
              <div className="relative space-y-24 pl-8">
                 {/* Timeline Line */}
                 <div className="absolute left-0 top-1 bottom-0 w-px bg-black/10"></div>
                 
                 <div className="relative">
                    <div className="absolute -left-[36.5px] top-1 w-4 h-4 rounded-full bg-white border border-gold/40"></div>
                    <p className="text-gold tracking-[0.3em] uppercase text-[9px] mb-2">Day 1 · Saturday</p>
                    <h3 className="text-xl font-light mb-1">Welcome Reception</h3>
                    <p className="text-[11px] text-maison-text/60 italic">4:00 PM · Seine River</p>
                 </div>

                 <div className="relative py-8">
                    <img src="/assets/maison-doree/candles.png" alt="" className="w-16 mx-auto opacity-60" />
                 </div>

                 <div className="relative">
                    <div className="absolute -left-[36.5px] top-1 w-4 h-4 rounded-full bg-white border border-gold/40"></div>
                    <p className="text-gold tracking-[0.3em] uppercase text-[9px] mb-2">Day 2 · Sunday</p>
                    <h3 className="text-xl font-light mb-1">Wedding Ceremony</h3>
                    <p className="text-[11px] text-maison-text/60 italic">5:30 PM · Hotel Chapel</p>
                 </div>

                 <div className="relative">
                    <div className="absolute -left-[36.5px] top-1 w-4 h-4 rounded-full bg-white border border-gold/40"></div>
                    <h3 className="text-xl font-light mb-1">Dinner & Dancing</h3>
                    <p className="text-[11px] text-maison-text/60 italic">8:00 PM · Grand Ballroom</p>
                 </div>
              </div>
              
              <img src="/assets/maison-doree/flower-vase.png" alt="" className="absolute -right-12 -bottom-4 w-28 opacity-70" />
           </div>
        </section>

        {/* Section 6: Dress Code */}
        <section className="py-32 px-6 relative bg-white/30 overflow-hidden">
           <img src="/assets/maison-doree/bouquet.png" alt="" className="absolute top-8 -left-10 md:-left-16 w-44 md:w-52 h-auto z-10 opacity-60" />
           <img src="/assets/maison-doree/flower-stand.png" alt="" className="absolute -right-12 md:-right-20 top-[45%] w-28 md:w-36 h-auto z-10 opacity-60" />
           <img src="/assets/maison-doree/cypress.png" alt="" className="absolute -bottom-16 -left-8 md:-left-16 w-36 md:w-48 h-auto z-10 opacity-60" />
           
           <div className="max-w-lg mx-auto text-center relative z-20">
              <h2 className="section-title italic">Dress Code</h2>
              <div className="maison-card mt-12 bg-white/50 backdrop-blur-sm">
                 <h3 className="font-display text-2xl mb-4 italic">Black Tie Optional</h3>
                 <p className="text-sm italic text-maison-text/70 leading-relaxed">
                    We ask that our guests arrive in formal attire.<br />
                    Tuxedos and floor-length gowns are encouraged,<br />
                    but suits and formal cocktail dresses are also welcome.
                 </p>
              </div>
           </div>
        </section>

        {/* Section 7: Where to Stay */}
        <section className="py-44 px-6">
           <div className="max-w-4xl mx-auto">
              <h2 className="section-title text-center italic mb-20">Where to Stay</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
                 {/* Peninsula */}
                 <div className="relative group">
                    <img src="/assets/maison-doree/hotel-peninsula.png" alt="" className="absolute -top-16 -left-8 w-44 md:w-56 z-20 transition-transform duration-500 group-hover:scale-105" />
                    <div className="maison-card h-full pt-28">
                       <h3 className="font-display text-xl mb-2 italic">The Peninsula</h3>
                       <p className="text-[10px] text-maison-text/50 uppercase tracking-widest mb-4">Luxury Superior</p>
                       <p className="text-[11px] italic text-maison-text/70 mb-6">Our official wedding hotel where the ceremony will take place.</p>
                       <a href="#" className="text-gold uppercase tracking-widest text-[9px] border-b border-gold/30 pb-1">Book Now</a>
                    </div>
                 </div>

                 {/* Marriott */}
                 <div className="relative group">
                    <img src="/assets/maison-doree/hotel-marriott.png" alt="" className="absolute -top-8 left-1/2 -translate-x-1/2 w-48 md:w-60 z-20 transition-transform duration-500 group-hover:scale-105" />
                    <div className="maison-card h-full pt-32">
                       <h3 className="font-display text-xl mb-2 italic">JW Marriott</h3>
                       <p className="text-[10px] text-maison-text/50 uppercase tracking-widest mb-4">Elegant Comfort</p>
                       <p className="text-[11px] italic text-maison-text/70 mb-6">A beautiful alternative located just 5 minutes from the venue.</p>
                       <a href="#" className="text-gold uppercase tracking-widest text-[9px] border-b border-gold/30 pb-1">Book Now</a>
                    </div>
                 </div>

                 {/* Novotel */}
                 <div className="relative group">
                    <img src="/assets/maison-doree/hotel-novotel.png" alt="" className="absolute -top-16 -right-12 w-44 md:w-56 z-20 transition-transform duration-500 group-hover:scale-105" />
                    <div className="maison-card h-full pt-28">
                       <h3 className="font-display text-xl mb-2 italic">Hotel Novotel</h3>
                       <p className="text-[10px] text-maison-text/50 uppercase tracking-widest mb-4">Modern Stay</p>
                       <p className="text-[11px] italic text-maison-text/70 mb-6">Contemporary accommodations perfectly situated in the city center.</p>
                       <a href="#" className="text-gold uppercase tracking-widest text-[9px] border-b border-gold/30 pb-1">Book Now</a>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Section 8: Wedding Gift */}
        <section className="py-32 px-6">
           <div className="max-w-lg mx-auto relative group">
              <img src="/assets/maison-doree/roses-top-left.png" alt="" className="absolute -top-10 -left-10 w-32 z-20 opacity-80 transition-transform duration-700 group-hover:-rotate-12" />
              <img src="/assets/maison-doree/roses-bottom-right.png" alt="" className="absolute -bottom-10 -right-10 w-32 z-20 opacity-80 transition-transform duration-700 group-hover:rotate-12" />
              
              <div className="maison-card text-center p-16">
                 <h2 className="section-title italic !mb-4">Wedding Gift</h2>
                 <p className="text-sm italic text-maison-text/60 leading-relaxed mb-10">
                    Your presence at our wedding is the greatest gift of all. However, if you would like to honor us with a gift, a contribution towards our honeymoon fund would be appreciated.
                 </p>
                 <div className="space-y-4 pt-10 border-t border-black/5">
                    <p className="text-[10px] font-bold tracking-widest uppercase mb-1">Bank Account</p>
                    <p className="text-sm tracking-widest">DIANA & RICHARD WEDDING</p>
                    <p className="text-[12px] text-maison-text/50 font-mono">FR76 3000 6000 0123 4567 8901 234</p>
                 </div>
              </div>
           </div>
        </section>

        {/* Section 9: RSVP */}
        <section className="py-44 px-6 bg-white/20">
           <div className="max-w-xl mx-auto text-center">
              <img src="/assets/maison-doree/monogram.png" alt="" className="w-16 mx-auto mb-12 opacity-40" />
              <h2 className="section-title italic mb-4">RSVP</h2>
              <p className="uppercase tracking-[0.3em] text-[10px] mb-16">Please reply by June 30th, 2026</p>
              
              <form className="space-y-10 text-left max-w-md mx-auto">
                 <div>
                    <label className="text-[10px] tracking-widest uppercase mb-2 block opacity-60">Full Name</label>
                    <input type="text" className="maison-input" placeholder="Your Name" />
                 </div>
                 <div>
                    <label className="text-[10px] tracking-widest uppercase mb-2 block opacity-60">Attendance</label>
                    <div className="flex gap-8 mt-4">
                       <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="attendance" className="accent-gold" />
                          <span className="text-sm italic">Happily Attend</span>
                       </label>
                       <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="attendance" className="accent-gold" />
                          <span className="text-sm italic">Regretfully Decline</span>
                       </label>
                    </div>
                 </div>
                 <div className="pt-8 flex flex-col items-center">
                    <div className="relative w-full flex items-center justify-center gap-12">
                       <img src="/assets/maison-doree/vase-left.png" alt="" className="w-24 md:w-32 opacity-80" />
                       <button type="button" className="maison-btn whitespace-nowrap">Confirm Presence</button>
                       <img src="/assets/maison-doree/vase-right.png" alt="" className="w-24 md:w-32 opacity-80" />
                    </div>
                 </div>
              </form>
           </div>
        </section>

        {/* Footer */}
        <footer className="py-24 text-center">
           <img src="/assets/maison-doree/flower-stand.png" alt="" className="w-12 mx-auto mb-8 opacity-40" />
           <p className="font-display text-4xl mb-2">{data.couple.bride} & {data.couple.groom}</p>
           <p className="text-[9px] tracking-[0.5em] uppercase text-gold">Paris · July 2026</p>
        </footer>
      </main>

      {/* Audio Button */}
      <button 
        onClick={toggleMute}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-white/80 backdrop-blur-md shadow-lg flex items-center justify-center text-maison-gold border border-maison-gold/10 hover:scale-110 transition-all"
      >
        {isMuted ? (
           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
        ) : (
           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
        )}
      </button>
    </div>
  );
}
