"use client";

import { useEffect, useState, useRef } from "react";
import "./teatro.css";
import data from "./data.json";

export default function TeatroDemo() {
  const [timeLeft, setTimeLeft] = useState({ days: 130, hours: 5, minutes: 51, seconds: 31 });
  const [showIntro, setShowIntro] = useState(true);
  const [introStep, setIntroStep] = useState(0); // 0: Click to open, 1: Opening
  const [isVideoReady, setIsVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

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

    const timeout = setTimeout(() => {
      if (introStep === 0) setIntroStep(1);
    }, 6000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [introStep]);

  const handleOpenCurtain = () => {
    setIntroStep(2);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play().catch(e => console.log("Video play failed:", e));
    }
    setTimeout(() => {
      setShowIntro(false);
    }, 1500);
  };

  return (
    <div id="root" className="teatro-template overflow-x-hidden">
      {/* Intro Overlay */}
      {showIntro && (
        <div 
          className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#5C2018] transition-opacity duration-1000 ${introStep === 2 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          onClick={introStep === 1 ? handleOpenCurtain : undefined}
        >
          {/* We use a video with a poster as the curtain */}
          <video 
            ref={videoRef}
            src="/assets/teatro/curtain-video.mp4" 
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${introStep === 0 ? 'opacity-0' : 'opacity-100'}`} 
            muted 
            playsInline 
            loop
            preload="auto"
            onLoadedData={() => {
              setIsVideoReady(true);
              if (introStep === 0) setIntroStep(1);
            }}
          />
          
          {/* Loading State */}
          {introStep === 0 && (
            <div className="relative z-20 flex flex-col items-center text-center">
              <div className="w-16 h-16 border-2 border-white/20 border-t-white rounded-full animate-spin mb-6" />
              <p className="font-display text-[10px] tracking-[0.4em] uppercase text-white/60">Preparing the Premiere</p>
            </div>
          )}

          <div className="absolute inset-0 bg-black/20" />
          
          <div className={`relative z-10 text-center transition-all duration-700 ${introStep === 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
            <div className="mb-6">
              <span className="font-script text-white text-5xl md:text-7xl block mb-2">The Grand Premiere</span>
              <div className="h-px w-24 bg-white/40 mx-auto" />
            </div>
            
            <button 
              className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-display uppercase tracking-[0.3em] text-xs hover:bg-white/20 transition-all duration-300 cursor-pointer hover:scale-105"
            >
              Open the Curtain
            </button>
          </div>
        </div>
      )}

      <main className={`bg-white transition-opacity duration-1000 ${showIntro && introStep !== 2 ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        {/* Language Switcher */}
        <div className="fixed top-4 right-4 z-[9999] flex items-center gap-1 backdrop-blur-sm rounded-full p-1 transition-all duration-300" style={{ backgroundColor: "rgba(250, 248, 245, 0.95)", border: "1px solid rgba(92, 32, 24, 0.2)" }}>
          <button className="px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 bg-[#5C2018] text-white">EN</button>
          <button className="px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 bg-transparent text-[#5C2018]">IT</button>
        </div>

        {/* Audio (Hidden) */}
        <audio ref={audioRef} src="/assets/teatro/intro-music.mp3" loop preload="auto"></audio>
        
        {/* Audio Toggle */}
        <div className="fixed bottom-6 right-6 z-50">
          <button className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg bg-[#5C2018] border-2 border-[#5C2018]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-volume2 w-5 h-5 text-white">
              <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path>
              <path d="M16 9a5 5 0 0 1 0 6"></path>
              <path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path>
            </svg>
          </button>
        </div>
        
        {/* Hero Section */}
        <section className="relative h-screen w-full cursor-pointer overflow-hidden">
          <video src="/assets/teatro/curtain-video.mp4" className="absolute inset-0 w-full h-full object-cover block" autoPlay loop muted playsInline preload="auto"></video>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center text-center max-w-[55%] md:max-w-[45%] lg:max-w-[40%] px-4 pt-4">
              <p className="font-display text-[8px] md:text-[10px] tracking-[0.15em] uppercase mb-4 text-[#5C2018]">You are cordially invited to celebrate the wedding of</p>
              <h1 className="font-script text-6xl md:text-7xl lg:text-8xl mb-0 leading-none text-[#5C2018]">{data.couple.groom}</h1>
              <span className="font-script text-3xl md:text-4xl text-[#5C2018]">&amp;</span>
              <h1 className="font-script text-6xl md:text-7xl lg:text-8xl mb-10 leading-none text-[#5C2018]">{data.couple.bride}</h1>
            </div>
          </div>
          <div className="absolute bottom-40 left-0 right-0 flex justify-center px-4">
            <p className="font-display text-[11px] md:text-sm tracking-[0.12em] uppercase leading-relaxed text-center max-w-[85%] md:max-w-[70%] lg:max-w-[60%] text-[#5C2018]">We would like to invite you to celebrate with us the most special day of our lives. It would be an honor to have you present at this important moment.</p>
          </div>
          <div className="absolute bottom-8 left-0 right-0 flex justify-center">
            <div className="flex flex-col items-center">
              <p className="font-display text-[10px] tracking-[0.2em] uppercase mb-2 text-[#5C2018]">Scroll</p>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5C2018" strokeWidth="1.5"><path d="M12 5v14M5 12l7 7 7-7"></path></svg>
            </div>
          </div>
        </section>

        {/* ... rest of the content ... */}
        <section className="min-h-screen flex flex-col items-center justify-center py-8 px-8 bg-[#FAF8F5]">
          <div className="text-center mb-8">
            <h2 className="font-script text-4xl md:text-5xl mb-4 text-[#5C2018]">Reveal</h2>
            <p className="font-body text-sm tracking-[0.15em] uppercase text-[#5C2018]">Scratch to discover the date</p>
          </div>
          <div className="flex gap-6 md:gap-10">
            {["10", "Sept", "2027"].map((part, i) => (
              <div key={i} className="relative flex flex-col items-center">
                <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden bg-white border border-[#5C2018]/10 flex items-center justify-center">
                   <span className="font-display text-2xl md:text-3xl text-[#5C2018]">{part}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-12 bg-white flex flex-col items-center justify-center px-8">
          <div className="text-center mb-10">
            <h2 className="font-script text-4xl md:text-5xl mb-2 text-[#5C2018]">Countdown</h2>
          </div>
          <div className="flex gap-4 md:gap-8">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours.toString().padStart(2, '0') },
              { label: "Min", value: timeLeft.minutes.toString().padStart(2, '0') },
              { label: "Sec", value: timeLeft.seconds.toString().padStart(2, '0') }
            ].map((unit, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center border border-[#5C2018] rounded-lg mb-2">
                  <span className="font-display text-2xl md:text-3xl text-[#5C2018]">{unit.value}</span>
                </div>
                <span className="font-body text-[10px] md:text-xs tracking-[0.15em] uppercase text-[#5C2018]">{unit.label}</span>
              </div>
            ))}
          </div>
          <p className="font-body text-sm tracking-wide mt-10 text-[#5C2018]">until the big day</p>
        </section>

        <section className="bg-white flex flex-col items-center justify-start pt-8 pb-12 px-8">
          <div className="text-center mb-4">
            <p className="font-body text-sm tracking-[0.15em] uppercase text-[#5C2018]">The celebration will take place at</p>
          </div>
          <div className="relative max-w-2xl w-full mb-8">
            <img src="/assets/teatro/venue-illustration.png" alt="Venue Illustration" className="w-full h-auto" />
          </div>
          <div className="text-center mb-4">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-wide leading-tight text-[#5C2018]">{data.location.name}</h2>
          </div>
          <div className="text-center mb-8">
            <p className="font-body text-xs tracking-[0.2em] uppercase text-[#5C2018]">{data.location.address1}</p>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-[#5C2018]">{data.location.address2}</p>
          </div>
          <div className="text-center mb-10">
            <p className="font-display text-2xl md:text-3xl tracking-wide text-[#5C2018]">{new Date(data.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
          </div>
          <div className="text-center">
            <p className="font-script text-3xl md:text-4xl text-[#5C2018]">Reception to Follow</p>
          </div>
        </section>

        <section className="flex flex-col items-center justify-center py-8 px-4 bg-[#FAF8F5]">
          <div className="relative w-full max-w-md md:max-w-lg">
            <img src="/assets/teatro/menu-frame.png" alt="" className="w-full h-auto" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-[12%] -mt-8">
              {data.menu.map((item, i) => (
                <div key={i} className="text-center mb-5">
                  <h3 className="font-display text-xs md:text-sm tracking-[0.2em] uppercase mb-1 text-[#5C2018]">{item.title}</h3>
                  <p className="font-body text-[10px] md:text-xs text-[#5C2018]">{item.desc}</p>
                  <p className="font-body text-[10px] md:text-xs italic text-[#5C2018]">{item.italic}</p>
                </div>
              ))}
              <div className="text-center">
                <p className="font-script text-lg md:text-xl text-[#5C2018]">Vini della Tenuta</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white flex flex-col items-center justify-center py-12 px-8">
          <div className="text-center mb-8">
            <h2 className="font-display text-5xl md:text-6xl tracking-wide text-[#5C2018]">Dress Code</h2>
          </div>
          <div className="w-full max-w-xs mb-8">
            <img src="/assets/teatro/dresscode-illustration.png" alt="Dress Code Illustration" className="w-full h-auto" />
          </div>
          <div className="text-center max-w-xl mb-8">
            <p className="font-body text-base leading-relaxed text-[#5C2018]">We invite you to dress elegantly and formally to celebrate this special day with us.</p>
          </div>
          <div className="text-center mb-8">
            <p className="font-display text-3xl md:text-4xl tracking-wide text-[#5C2018]">Formal Attire</p>
          </div>
          <div className="text-center">
            <p className="font-script text-2xl md:text-3xl text-[#5C2018]">Please avoid wearing white</p>
          </div>
        </section>

        <section className="flex flex-col items-center justify-center py-12 px-8 bg-[#FAF8F5]">
          <div className="text-center mb-12">
            <p className="font-body text-xs tracking-[0.2em] uppercase mb-4 text-[#5C2018]">Wedding registry</p>
            <img src="/assets/teatro/gift-icon.png" alt="Regalo" className="w-28 h-28 mx-auto mb-4 object-contain" />
            <h2 className="font-display text-5xl md:text-6xl tracking-wide text-[#5C2018]">Gifts</h2>
          </div>
          <div className="text-center max-w-xl mb-12">
            <p className="font-body text-base leading-relaxed mb-6 text-[#5C2018]">Your presence is the best gift we could receive. However, if you wish to contribute to our new life together, you can do so via bank transfer.</p>
          </div>
          <div className="text-center mb-12">
            <p className="font-script text-3xl md:text-4xl text-[#5C2018]">With all our love</p>
          </div>
          <div className="text-center">
            <p className="font-body text-xs tracking-[0.2em] uppercase mb-4 text-[#5C2018]">Bank details</p>
            <div className="border-2 px-8 py-6 inline-block border-[#5C2018]">
              <p className="font-body text-sm tracking-wide mb-2 text-[#5C2018]">ACCOUNT HOLDER: {data.bankDetails.holder}</p>
              <p className="font-body text-sm tracking-wide mb-2 text-[#5C2018]">IBAN: {data.bankDetails.iban}</p>
              <p className="font-body text-sm tracking-wide text-[#5C2018]">REFERENCE: {data.bankDetails.reference}</p>
            </div>
          </div>
        </section>

        <section className="bg-white flex flex-col items-center justify-center py-12 px-8">
          <div className="text-center mb-12">
            <p className="font-body text-xs tracking-[0.2em] uppercase mb-4 text-[#5C2018]">How to get there</p>
            <h2 className="font-display text-5xl md:text-6xl tracking-wide text-[#5C2018]">Transport</h2>
          </div>
          <div className="text-center max-w-xl mb-16">
            <p className="font-body text-base leading-relaxed text-[#5C2018]">We have organized buses from the center of Florence to the villa so you can enjoy the celebration without worries.</p>
          </div>
          <div className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.2em] uppercase mb-6 text-[#5C2018]">Bus departure</p>
            <p className="font-display text-2xl md:text-3xl tracking-wide mb-2 text-[#5C2018]">{data.transport.departure}</p>
            <p className="font-display text-xl md:text-2xl tracking-wide text-[#5C2018]">{data.transport.departureTime}</p>
          </div>
          <div className="text-center mb-12">
            <p className="font-body text-xs tracking-[0.2em] uppercase mb-6 text-[#5C2018]">Return to Florence</p>
            <p className="font-display text-xl md:text-2xl tracking-wide text-[#5C2018]">{data.transport.returnTime}</p>
          </div>
          <div className="text-center">
            <p className="font-script text-2xl md:text-3xl text-[#5C2018]">Please indicate in your RSVP if you need transport</p>
          </div>
        </section>

        <section id="rsvp" className="py-16 px-6 bg-[#FAF8F5]">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-script text-4xl md:text-5xl mb-2 text-[#5C2018]">Confirm your attendance</h2>
            </div>
            <form className="rounded-2xl p-6 md:p-8 space-y-6 bg-white/60 border border-[#5C2018]/10" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="font-body text-xs tracking-widest uppercase mb-2 block text-[#5C2018]">Full Name *</label>
                <input className="w-full bg-white/80 border border-[#5C2018]/20 focus:border-[#5C2018] rounded-xl px-4 py-3 outline-none text-[#5C2018]" required placeholder="Your name" />
              </div>
              <div>
                <label className="font-body text-xs tracking-widest uppercase mb-2 block text-[#5C2018]">Will you attend? *</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button type="button" className="flex-1 py-3 px-4 rounded-xl font-body text-sm border border-[#5C2018]/20 bg-white/80 text-[#5C2018]">Yes, I'll be there!</button>
                  <button type="button" className="flex-1 py-3 px-4 rounded-xl font-body text-sm border border-[#5C2018]/20 bg-white/80 text-[#5C2018]">No, I can't make it</button>
                </div>
              </div>
              <button className="w-full bg-[#5C2018] text-white py-4 rounded-xl font-body text-sm tracking-wide hover:opacity-90 transition-opacity">
                Confirm
              </button>
            </form>
          </div>
        </section>

        <section className="py-12 bg-white flex flex-col items-center justify-center px-6">
           <div className="text-center">
              <p className="font-script text-4xl text-[#5C2018]">{data.couple.groom} & {data.couple.bride}</p>
           </div>
        </section>
      </main>
    </div>
  );
}

