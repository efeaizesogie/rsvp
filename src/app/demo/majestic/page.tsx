"use client";

import { useEffect, useState } from "react";
import "./majestic.css";
import data from "./data.json";

export default function MajesticDemo() {
  const [timeLeft, setTimeLeft] = useState({ days: 452, hours: 5, minutes: 3, seconds: 36 });

  useEffect(() => {
    const target = new Date(data.date).getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;
      if (distance < 0) {
        clearInterval(interval);
        return;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="root" className="majestic-template">
      {/* Watermark */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 9999 }}>
        <div className="absolute watermark-container" style={{ width: "180px", opacity: 0.8, top: "50%", left: "50%" }}>
          <img src="/assets/majestic/watermark.png" alt="" className="w-full h-auto" draggable="false" />
        </div>
        <style>{`
          .watermark-container {
            animation: 25s ease-in-out 0s infinite normal none running watermark-x, 18s ease-in-out 0s infinite normal none running watermark-y;
          }
          @keyframes watermark-x {
            0%, 100% { transform: translateX(-80%); }
            50% { transform: translateX(-20%); }
          }
          @keyframes watermark-y {
            0%, 100% { top: 20%; }
            50% { top: 75%; }
          }
        `}</style>
      </div>
      
      {/* Audio */}
      <audio src="/assets/majestic/intro-music.mp3" preload="auto" loop></audio>
      <button className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-[#5C6D5F]/90 text-white shadow-lg hover:bg-[#5C6D5F] transition-all duration-300 backdrop-blur-sm" aria-label="Mute">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-volume2">
          <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path>
          <path d="M16 9a5 5 0 0 1 0 6"></path>
          <path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path>
        </svg>
      </button>
      
      <main className="bg-[#FAF9F6]">
        {/* HERO SECTION */}
        <section className="relative min-h-[100dvh] flex items-start justify-center pt-[42vh] overflow-hidden bg-[#FAF9F6]">
          <div className="absolute inset-0">
            <video 
              src="/assets/majestic/hero-bg.mp4" 
              poster="/assets/majestic/hero-poster.jpg" 
              autoPlay 
              loop 
              muted 
              playsInline 
              preload="auto" 
              className="w-full h-full object-cover object-center"
            ></video>
          </div>
          <div className="relative z-10 flex flex-col items-center text-center px-6 pt-[70px]">
            <p className="text-sm md:text-base tracking-[0.3em] uppercase font-body mb-4 text-foreground/80">We are getting married</p>
            <h1 className="font-script text-6xl md:text-8xl mb-3 text-foreground">{data.couple.names}</h1>
            <p className="text-sm md:text-base tracking-[0.2em] uppercase font-body text-foreground/70">
              {new Date(data.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </section>

        {/* COUNTDOWN SECTION */}
        <section id="countdown" className="py-20 bg-[#FDFCFB] overflow-hidden relative -mt-px">
          <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
            <h2 className="font-script text-4xl md:text-6xl text-foreground mb-3">Countdown</h2>
            <div className="grid grid-cols-4 gap-2 md:gap-8 max-w-3xl mx-auto">
              <div className="p-2 md:p-6"><span className="block font-display text-4xl sm:text-5xl md:text-7xl font-light text-foreground">{timeLeft.days}</span><span className="block mt-1 md:mt-2 text-[10px] sm:text-xs tracking-[0.15em] md:tracking-[0.2em] uppercase text-foreground/70 font-body">Days</span></div>
              <div className="p-2 md:p-6"><span className="block font-display text-4xl sm:text-5xl md:text-7xl font-light text-foreground">{timeLeft.hours}</span><span className="block mt-1 md:mt-2 text-[10px] sm:text-xs tracking-[0.15em] md:tracking-[0.2em] uppercase text-foreground/70 font-body">Hours</span></div>
              <div className="p-2 md:p-6"><span className="block font-display text-4xl sm:text-5xl md:text-7xl font-light text-foreground">{timeLeft.minutes}</span><span className="block mt-1 md:mt-2 text-[10px] sm:text-xs tracking-[0.15em] md:tracking-[0.2em] uppercase text-foreground/70 font-body">Minutes</span></div>
              <div className="p-2 md:p-6"><span className="block font-display text-4xl sm:text-5xl md:text-7xl font-light text-foreground">{timeLeft.seconds}</span><span className="block mt-1 md:mt-2 text-[10px] sm:text-xs tracking-[0.15em] md:tracking-[0.2em] uppercase text-foreground/70 font-body">Seconds</span></div>
            </div>
          </div>
        </section>

        {/* DETAILS / LOCATION SECTION */}
        <section className="bg-[#FAF9F6]">
          <div className="w-full">
            <img src="/assets/majestic/string-lights.png" alt="String lights decoration" className="w-full object-contain" />
          </div>
          <div className="max-w-4xl mx-auto py-10 pt-4 pb-0">
            <div className="text-center mb-0">
              <h2 className="font-script text-5xl md:text-6xl text-[#3A453C] mb-3">The Details</h2>
              <p className="text-sm text-[#3A453C]/85 font-body tracking-widest uppercase">Everything you need to know</p>
            </div>
          </div>
          <div className="flex flex-col items-center px-4">
            <div className="relative w-[440px] md:w-[540px] aspect-[5/6] flex items-center justify-center">
              <img src="/assets/majestic/ornate-badge.png" alt="" className="absolute inset-0 w-full h-full object-contain pointer-events-none" />
              <div className="relative z-10 text-center px-10 pt-2">
                <h3 className="font-script text-4xl md:text-5xl text-[#3A453C] mb-3">Location</h3>
                <span className="font-display text-base md:text-lg uppercase tracking-widest text-[#3A453C] block mb-3">{data.location.name}</span>
                <div className="flex items-center justify-center gap-2 text-[#3A453C]/70">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-4 h-4"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  <span className="font-body text-sm font-semibold">{data.location.hours}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-row gap-3 justify-center -mt-2 mb-4">
              <a href={data.location.googleMapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium h-9 rounded-md px-3 gap-2 bg-[#3A453C] text-white hover:bg-[#3A453C]/90">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-4 h-4"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>Google Maps
              </a>
              <button className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium h-9 rounded-md px-3 gap-2 bg-[#3A453C] text-white hover:bg-[#3A453C]/90">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar w-4 h-4"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>Calendar
              </button>
            </div>
          </div>
        </section>

        {/* ORDER OF THE DAY SECTION */}
        <section className="relative bg-[#FAF9F6] overflow-hidden">
          <div className="flex justify-center pt-16 md:pt-20">
            <img src="/assets/majestic/couple-dancing.png" alt="Couple dancing illustration" className="w-56 md:w-72 object-contain" />
          </div>
          <div className="relative z-10 pt-6 md:pt-8 px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-6">
                <h2 className="font-script text-5xl md:text-6xl text-[#3A453C] mb-3">Order of the Day</h2>
                <p className="text-sm text-[#3A453C]/60 font-body tracking-widest uppercase">What we have planned for you</p>
              </div>
            </div>
          </div>
          <div className="relative mt-8 md:mt-12 pb-16 md:pb-20 px-6">
            <div className="flex flex-col items-center">
              {data.schedule.map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  {i > 0 && <div className="w-px bg-[#3A453C]/30 h-10 md:h-14"></div>}
                  <div className="text-center py-1 transition-all duration-500">
                    {item.time && <p className="text-[#3A453C]/60 font-body text-sm tracking-widest uppercase mb-1">{item.time}</p>}
                    <h3 className="font-display text-xl md:text-2xl text-[#3A453C] mb-1 font-medium">{item.title}</h3>
                    <p className="text-[#3A453C]/80 font-body text-base md:text-lg whitespace-pre-line">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DRESS CODE SECTION */}
        <section className="py-20 bg-[#FAF9F6]">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-0">
              <h2 className="font-script text-5xl md:text-6xl text-[#3A453C] mb-3 tracking-tight">Dress Code</h2>
              <p className="text-sm text-[#3A453C]/60 font-body tracking-widest uppercase">A few gentle reminders</p>
            </div>
            <div className="text-center px-4">
              <img src="/assets/majestic/dress-code-illustration.png" alt="Elegant guests illustration" className="w-full mx-auto relative z-10 mb-[-2.5rem]" />
              <div className="bg-white rounded-[2rem] p-8 pt-12 shadow-sm space-y-5 relative z-0">
                <div>
                  <h3 className="font-display text-xl text-[#3A453C] mb-2">Formal Attire</h3>
                  <p className="text-[#3A453C]/70 font-body leading-relaxed">We kindly ask you to dress formally to join us on this very special day.</p>
                </div>
                <p className="text-[#3A453C]/70 font-body leading-relaxed italic text-sm">Please avoid wearing white — it is reserved for the bride.</p>
              </div>
            </div>
          </div>
        </section>

        {/* GIFTS SECTION */}
        <section className="py-20 bg-[#FAF9F6]">
          <div className="max-w-2xl mx-auto px-4">
            <div className="text-center">
              <h2 className="font-script text-5xl md:text-6xl text-[#3A453C] mb-3">Gifts</h2>
              <p className="text-sm text-[#3A453C]/60 font-body tracking-widest uppercase mb-4">A thoughtful gesture</p>
              <img src="/assets/majestic/envelope-illustration.png" alt="" className="w-52 mx-auto mb-8" />
              <div className="relative max-w-lg mx-auto pb-16">
                <div className="px-8 md:px-16 pt-10 pb-28">
                  <p className="text-[#3A453C]/80 font-body leading-relaxed text-lg mb-8">Your presence is the greatest gift of all. For those who wish to give a little something, you can do so in the following ways:</p>
                  <div className="mb-3 text-left border border-[#5C6D5F]/20 rounded-lg overflow-hidden">
                    <button className="w-full flex items-center justify-between px-4 py-3 bg-white/60 hover:bg-white/80 transition-colors">
                      <div className="flex items-center gap-2"><span className="text-[#3A453C] font-body font-semibold text-base">Card</span><span className="text-xs bg-[#5C6D5F]/20 text-[#3A453C]/70 font-body px-2 py-0.5 rounded-full">preferred</span></div>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down text-[#3A453C]/50 transition-transform duration-300"><path d="m6 9 6 6 6-6"></path></svg>
                    </button>
                  </div>
                  <div className="text-left border border-[#5C6D5F]/20 rounded-lg overflow-hidden">
                    <button className="w-full flex items-center justify-between px-4 py-3 bg-white/60 hover:bg-white/80 transition-colors">
                      <span className="text-[#3A453C] font-body font-semibold text-base">Bank Transfer</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down text-[#3A453C]/50 transition-transform duration-300"><path d="m6 9 6 6 6-6"></path></svg>
                    </button>
                  </div>
                </div>
                <img src="/assets/majestic/flower-bouquet.png" alt="" className="absolute left-1/2 -translate-x-1/2 w-72 pointer-events-none z-10" style={{ bottom: 0 }} />
              </div>
            </div>
          </div>
        </section>

        {/* RSVP FORM SECTION */}
        <section id="rsvp" className="pt-8 pb-0 md:pt-10 md:pb-0 px-6" style={{ backgroundColor: "#F0E9E1" }}>
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-script text-5xl md:text-6xl text-[#3A453C] mb-3 text-center">RSVP</h2>
              <p className="text-sm text-[#3A453C]/60 font-body tracking-widest uppercase">We hope you can make it</p>
            </div>
            <form className="space-y-6 pb-20" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-sm leading-none text-[#3A453C] font-medium">Will you attend? *</label>
                <div role="radiogroup" className="flex gap-6 mt-3">
                  <div className="flex items-center space-x-2">
                    <input type="radio" value="yes" id="yes" name="attend" className="accent-[#3A453C]" />
                    <label className="text-sm font-medium leading-none cursor-pointer text-[#3A453C]" htmlFor="yes">Yes, I'll be there</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" value="no" id="no" name="attend" className="accent-[#3A453C]" />
                    <label className="text-sm font-medium leading-none cursor-pointer text-[#3A453C]" htmlFor="no">Sorry, I can't make it</label>
                  </div>
                </div>
              </div>
              <div>
                <label className="text-sm leading-none text-[#3A453C] font-medium" htmlFor="name">Full name *</label>
                <input className="flex h-10 w-full rounded-md border px-3 py-2 mt-2 bg-[#FAF9F6] border-[#5C6D5F]/30 text-[#3A453C] placeholder:text-[#3A453C]/50 focus:border-[#3A453C] outline-none" id="name" required placeholder="Your full name" />
              </div>
              <div>
                <label className="text-sm leading-none text-[#3A453C] font-medium" htmlFor="phone">Contact phone *</label>
                <input type="tel" className="flex h-10 w-full rounded-md border px-3 py-2 mt-2 bg-[#FAF9F6] border-[#5C6D5F]/30 text-[#3A453C] placeholder:text-[#3A453C]/50 focus:border-[#3A453C] outline-none" id="phone" required placeholder="+44 7700 900000" />
              </div>
              <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm h-10 px-4 py-2 w-full gap-2 bg-[#3A453C] hover:bg-[#3A453C]/90 text-white font-medium" type="submit">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send w-4 h-4"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path><path d="m21.854 2.147-10.94 10.939"></path></svg>Send RSVP
              </button>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <div className="relative" style={{ backgroundColor: "#CDC6B0" }}>
          <footer className="relative text-center min-h-[500px] flex flex-col justify-start" style={{ backgroundColor: "#F0E9E1" }}>
            <div className="flex flex-col items-center pt-12">
              <p className="font-script text-3xl text-[#3A453C] mt-2 mb-1">{data.couple.names}</p>
              <p className="text-sm text-[#3A453C]/80 font-body tracking-wide">
                {new Date(data.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
              <img src="/assets/majestic/footer-ornament.png" alt="Ornament" className="w-80 md:w-96 mx-auto mt-8" />
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
