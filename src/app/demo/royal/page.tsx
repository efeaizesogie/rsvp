"use client";

import { useEffect, useState, useRef } from "react";
import "./royal.css";
import data from "./data.json";

export default function RoyalDemo() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isMuted, setIsMuted] = useState(true);
  const [showIntro, setShowIntro] = useState(true);
  const [introStep, setIntroStep] = useState(0); // 0: Click Envelope, 1: Animation
  const audioRef = useRef<HTMLAudioElement>(null);
  const introVideoRef = useRef<HTMLVideoElement>(null);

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
        minutes: Math.floor((distance % (1000 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    setIntroStep(1);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      setIsMuted(false);
    }
    if (introVideoRef.current) {
      introVideoRef.current.play();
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
    <div id="root" className="royal-template">
      <audio ref={audioRef} src="/assets/royal/bg-music.mp3" loop></audio>

      {/* Intro Transition */}
      {showIntro && (
        <div className="royal-intro-overlay" onClick={introStep === 0 ? handleStart : undefined}>
          {introStep === 0 ? (
            <div className="relative w-full h-full flex items-center justify-center bg-[#f9f6f0]">
              <img src="/assets/royal/intro-poster.jpg" alt="Envelope" className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-700" />
              <img src="/assets/royal/watermark.png" alt="Cupid" className="royal-watermark" />
            </div>
          ) : (
            <video 
              ref={introVideoRef}
              onEnded={handleVideoEnd}
              className="w-full h-full object-cover"
              src="/assets/royal/intro-video.mp4"
              poster="/assets/royal/intro-poster.jpg"
              playsInline
              autoPlay
              muted={false}
            />
          )}
        </div>
      )}

      <main className={`bg-textured transition-opacity duration-1000 ${showIntro ? 'opacity-0' : 'opacity-100'}`}>
        {/* Section 1: Hero */}
        <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover" 
            src="/assets/royal/hero-video.mp4" 
          />
          <div className="absolute inset-0 bg-white/10"></div>
          <div className="relative z-10 text-center px-6">
            <p className="font-body text-xs md:text-sm tracking-[0.4em] uppercase mb-8 text-royal-blue/60">We invite you to celebrate the wedding of</p>
            <h1 className="font-display text-7xl md:text-9xl text-royal-blue mb-4 leading-none">{data.couple.bride}</h1>
            <span className="font-display text-4xl md:text-5xl text-royal-gold my-4 block">&amp;</span>
            <h1 className="font-display text-7xl md:text-9xl text-royal-blue leading-none">{data.couple.groom}</h1>
            <div className="mt-12">
               <p className="font-body text-lg md:text-xl text-royal-blue/80 tracking-widest">{new Date(data.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
               <p className="font-body text-sm md:text-base text-royal-blue/60 tracking-[0.2em] uppercase mt-2">{data.location.name} · {data.location.city}</p>
            </div>
          </div>
          <div className="absolute bottom-12 animate-bounce cursor-pointer" onClick={() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-royal-blue/40"><path d="M12 5v14M5 12l7 7 7-7"></path></svg>
          </div>
        </section>

        {/* Section 2: Details */}
        <section id="details" className="py-24 px-6 max-w-4xl mx-auto text-center">
            <img src="/assets/royal/floral-vase.png" alt="" className="w-24 md:w-32 mx-auto mb-10 opacity-80" />
            <h2 className="section-heading mb-8">Friday, {new Date(data.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-20">
                {data.events.map((event, i) => (
                   <div key={i} className="flex flex-col items-center">
                      <img src={`/assets/royal/${event.icon}`} alt="" className="w-16 h-16 object-contain mb-6 grayscale hover:grayscale-0 transition-all duration-500" />
                      <h3 className="font-display text-3xl text-royal-blue mb-2">{event.title}</h3>
                      <p className="font-body text-sm tracking-widest uppercase text-royal-gold mb-2">{event.time}</p>
                      <p className="font-body text-base text-royal-blue/80">{event.desc}</p>
                   </div>
                ))}
            </div>
            <img src="/assets/royal/bow-illustration.png" alt="" className="w-20 mx-auto mt-20 opacity-60" />
        </section>

        {/* Section 3: Venue Illustration */}
        <section className="bg-white/40 py-24 px-6 text-center">
            <div className="max-w-5xl mx-auto">
                <img src="/assets/royal/venue-front.png" alt="Venue" className="w-full h-auto rounded-3xl shadow-xl mb-12" />
                <h2 className="section-heading mb-4">{data.location.name}</h2>
                <p className="font-body text-sm tracking-[0.2em] uppercase text-royal-blue/60 mb-12">{data.location.address1}, {data.location.address2}</p>
                <div className="flex justify-center gap-8">
                   <a href="#" className="border border-royal-blue/20 px-8 py-3 rounded-full text-xs tracking-widest uppercase hover:bg-royal-blue hover:text-white transition-all">Google Maps</a>
                   <a href="#" className="border border-royal-blue/20 px-8 py-3 rounded-full text-xs tracking-widest uppercase hover:bg-royal-blue hover:text-white transition-all">Guest Info</a>
                </div>
            </div>
        </section>

        {/* Section 4: RSVP */}
        <section id="rsvp" className="py-32 px-6">
           <div className="max-w-lg mx-auto bg-white/60 p-12 rounded-[2rem] shadow-sm border border-white">
              <div className="text-center mb-12">
                 <img src="/assets/royal/cupid.png" alt="" className="w-12 mx-auto mb-6 opacity-40" />
                 <h2 className="section-heading !text-5xl mb-4">Kindly RSVP</h2>
                 <p className="font-body text-sm tracking-widest uppercase text-royal-blue/60">By August 10th, 2027</p>
              </div>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                 <div>
                    <label className="block font-body text-[10px] tracking-[0.3em] uppercase text-royal-blue/60 mb-3">Your Full Names</label>
                    <input className="w-full bg-transparent border-b border-royal-blue/10 py-3 outline-none focus:border-royal-gold transition-colors font-body text-lg" placeholder="Name and Surname" />
                 </div>
                 <div>
                    <label className="block font-body text-[10px] tracking-[0.3em] uppercase text-royal-blue/60 mb-3">Attendance</label>
                    <div className="flex gap-4">
                       <button className="flex-1 py-4 border border-royal-blue/10 rounded-xl font-body text-sm hover:bg-royal-blue hover:text-white transition-all">Yes, with pleasure</button>
                       <button className="flex-1 py-4 border border-royal-blue/10 rounded-xl font-body text-sm hover:bg-royal-blue hover:text-white transition-all">Sadly, no</button>
                    </div>
                 </div>
                 <button className="w-full bg-royal-blue text-white py-5 rounded-full font-body text-xs tracking-[0.3em] uppercase shadow-lg hover:bg-royal-blue/90 transition-all">Confirm Attendance</button>
              </form>
           </div>
        </section>

        {/* Footer */}
        <footer className="py-24 px-6 text-center">
            <img src="/assets/royal/watermark.png" alt="" className="w-20 mx-auto mb-10 opacity-30" />
            <h2 className="font-display text-5xl text-royal-blue">{data.couple.bride} & {data.couple.groom}</h2>
            <p className="font-body text-[10px] tracking-[0.4em] uppercase text-royal-blue/40 mt-6">September 2027 · Buckinghamshire</p>
        </footer>
      </main>

      {/* Audio Button */}
      <button 
        onClick={toggleMute}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-white/80 backdrop-blur-md shadow-xl flex items-center justify-center text-royal-blue border border-white hover:scale-110 transition-all duration-300"
      >
        {isMuted ? (
           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
        ) : (
           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
        )}
      </button>
    </div>
  );
}
