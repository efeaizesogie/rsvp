"use client";

import { useEffect, useState, useRef } from "react";
import "./boho.css";
import data from "./data.json";

export default function BohoDemo() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isMuted, setIsMuted] = useState(true);
  const [showIntro, setShowIntro] = useState(true);
  const [introStep, setIntroStep] = useState(0); // 0: Preparing, 1: Ready to Tap, 2: Envelope opening
  const [isVideoReady, setIsVideoReady] = useState(false);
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
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    // Fallback: if video takes too long, just show the envelope anyway
    const timeout = setTimeout(() => {
      if (introStep === 0) setIntroStep(1);
    }, 6000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [introStep]);

  const handleStart = () => {
    // We allow start even if video not fully ready as fallback
    setIntroStep(2);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      setIsMuted(false);
    }
    if (introVideoRef.current) {
      introVideoRef.current.muted = false; // Unmute for playback
      introVideoRef.current.play().catch(e => console.log("Video play failed:", e));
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
    <div id="root" className="boho-template overflow-x-hidden">
      <audio ref={audioRef} id="bg-music" src="/assets/boho/bg-music.mp3" loop preload="auto"></audio>

      {/* Intro Overlay */}
      {showIntro && (
        <div 
          className={`intro-overlay fixed inset-0 z-[10000] flex items-center justify-center bg-[#fbfaf8] transition-opacity duration-1000 ${introStep === 2 ? 'pointer-events-none' : 'opacity-100'}`}
          onClick={introStep === 1 ? handleStart : undefined}
        >
          {/* Always render video for preloading */}
          <video 
            ref={introVideoRef}
            onEnded={handleVideoEnd}
            onLoadedData={() => {
              setIsVideoReady(true);
              if (introStep === 0) setIntroStep(1);
            }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${introStep === 2 ? 'opacity-100' : 'opacity-0'}`}
            src="/assets/boho/intro-video.mp4"
            poster="/assets/boho/intro-poster.jpg"
            playsInline
            preload="auto"
            muted={true}
          />

          <div className={`relative z-20 w-full h-full flex flex-col items-center justify-center transition-all duration-1000 ${introStep === 2 ? 'opacity-0 pointer-events-none scale-110' : 'opacity-100'}`}>
            <div className="relative w-full h-full flex items-center justify-center">
              <img 
                src="/assets/boho/intro-poster.jpg" 
                alt="Wedding Invitation Envelope" 
                className={`w-full h-full object-cover transition-all duration-700 ${introStep === 1 ? 'cursor-pointer hover:scale-[1.02]' : 'opacity-0'}`}
              />
              
              
              
              {/* Loading State */}
              {introStep === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#fbfaf8]">
                  <div className="w-12 h-12 border-2 border-gold/20 border-t-gold rounded-full animate-spin mb-4" />
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gold">Preparing your experience</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <main className={`bg-background transition-opacity duration-1000 ${showIntro && introStep !== 2 ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        {/* Section 1: Hero Video Background */}
        <section className="relative min-h-screen flex flex-col overflow-hidden bg-white">
          <div className="absolute inset-0 overflow-hidden">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              preload="auto" 
              poster="/assets/boho/hero-poster.jpg" 
              className="absolute inset-0 w-full h-full object-cover" 
              src="/assets/boho/hero-video.mp4" 
            />
            <img src="/assets/boho/hero-poster.jpg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover -z-10" />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
          <div className="relative z-10 flex-1 flex flex-col">
            <div className="flex flex-col items-center text-center px-6 pt-20 md:pt-28">
              <p className="text-[10px] sm:text-sm md:text-base tracking-[0.25em] sm:tracking-[0.4em] uppercase text-white mb-4 font-body font-semibold drop-shadow-lg">Save the Date</p>
              <h1 className="mb-0 max-w-full">
                <span className="font-script font-normal text-6xl sm:text-7xl md:text-9xl lg:text-[10rem] text-white block leading-[0.9] drop-shadow-lg break-words">{data.couple.bride}</span>
                <span className="font-body md:text-3xl text-white/90 my-3 block italic drop-shadow-lg tracking-[0.2em] sm:tracking-[0.3em] text-2xl font-light">&amp;</span>
                <span className="font-script font-normal text-6xl sm:text-7xl md:text-9xl lg:text-[10rem] text-white block leading-[0.9] drop-shadow-lg break-words">{data.couple.groom}</span>
              </h1>
            </div>
            <div className="flex-1"></div>
            <div className="flex flex-col items-center text-center px-6 pb-8">
              <div>
                <p className="font-body sm:text-3xl md:text-4xl text-white drop-shadow-lg tracking-wide text-xl">
                  {new Date(data.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })} · {data.location.address2}
                </p>
              </div>
            </div>
          </div>
          <button 
            onClick={() => document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' })}
            className="relative z-10 flex flex-col items-center gap-2 text-center text-white hover:text-gold transition-colors cursor-pointer pb-8 border-none bg-transparent"
          >
            <span className="text-xs tracking-[0.3em] uppercase font-body drop-shadow-lg">RSVP</span>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down w-5 h-5 drop-shadow-lg"><path d="m6 9 6 6 6-6"></path></svg>
            </div>
          </button>
        </section>

        {/* Section 2: Countdown */}
        <section id="countdown" className="py-16 md:py-20 px-4 relative overflow-hidden bg-ivory">
          <div className="relative max-w-xl mx-auto text-center">
            <img src="/assets/boho/floral-palm.png" alt="" aria-hidden="true" className="mx-auto mb-6 w-40 md:w-48 select-none pointer-events-none" />
            <h2 className="section-heading mb-2 mx-[60px]">Counting Down to Our Wedding Weekend</h2>
            <p className="section-eyebrow mb-10 mx-[60px]">{new Date(data.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            <div className="flex items-center justify-center gap-2 md:gap-4">
              {[
                { label: 'Days', value: timeLeft.days },
                { label: 'Hours', value: timeLeft.hours.toString().padStart(2, '0') },
                { label: 'Minutes', value: timeLeft.minutes.toString().padStart(2, '0') }
              ].map((unit, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
                    <img src="/assets/boho/countdown-circle.png" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full select-none pointer-events-none" />
                    <span className="relative text-3xl md:text-4xl font-normal text-sage-dark leading-none tracking-[0.01em] font-subtitle">{unit.value}</span>
                  </div>
                  <span className="mt-3 text-[10px] tracking-[0.4em] uppercase text-gold-dark/80 font-body">{unit.label}</span>
                </div>
              ))}
            </div>
            <img src="/assets/boho/floral-hibiscus.png" alt="" aria-hidden="true" className="mx-auto mt-10 w-40 md:w-48 select-none pointer-events-none" />
          </div>
        </section>

        {/* Section 3: Schedule with Mosaic Frame */}
        <section className="bg-ivory py-20 md:py-28 text-center">
          <div className="relative max-w-2xl px-6 text-center mx-auto">
            <img src="/assets/boho/tile-frame.png" alt="" aria-hidden="true" className="pointer-events-none select-none absolute inset-0 w-full h-full z-0" draggable="false" />
            <div className="relative z-10 py-12 px-4 pt-[58px] pb-[58px]">
              <p className="section-eyebrow mb-4 mx-[60px]">A two-day celebration</p>
              <h2 className="section-heading mb-8 mx-[40px] whitespace-pre-line">{"Our Wedding\nWeekend"}</h2>
              <p className="text-sage-dark/90 font-body text-base md:text-lg leading-relaxed mb-8 mx-[20px]">
                Please join us for a two-day wedding celebration beginning with a Welcome Dinner followed by our Wedding Day.
              </p>
              <img src="/assets/boho/leaf-divider.png" alt="" aria-hidden="true" className="mx-auto mb-10 h-4 md:h-5 w-auto select-none" draggable="false" />
              <div className="space-y-10 mb-12">
                {data.events.map((event, i) => (
                  <div key={i}>
                    <p className="text-[11px] tracking-[0.32em] uppercase text-gold-dark/80 font-body mb-2">{event.date}</p>
                    <p className="font-script text-4xl md:text-5xl text-sage-dark leading-tight">{event.title}</p>
                  </div>
                ))}
              </div>
              <img src="/assets/boho/palm-sunset.png" alt="" aria-hidden="true" className="mx-auto mt-10 h-16 md:h-20 w-auto select-none" draggable="false" />
            </div>
          </div>
        </section>

        {/* Section 4: Travel Info */}
        <section className="bg-ivory py-20 md:py-28 text-center">
          <div className="max-w-2xl px-6 text-center mx-auto">
            <img src="/assets/boho/shell-divider.png" alt="" aria-hidden="true" className="mx-auto mb-6 w-20 h-auto select-none pointer-events-none" />
            <p className="section-eyebrow mb-4">Planning your trip</p>
            <div className="relative">
              <img src="/assets/boho/travel-palm-stamp.png" alt="" aria-hidden="true" className="absolute -left-6 top-4 w-28 md:w-32 select-none pointer-events-none -rotate-12" />
              <h2 className="section-heading mb-6 whitespace-pre-line relative z-10">{"Travel\nInformation"}</h2>
            </div>
            <img src="/assets/boho/flower-divider.png" alt="" aria-hidden="true" className="mx-auto mb-8 w-40 h-auto select-none pointer-events-none" />
            <p className="text-sage-dark/90 font-body text-base md:text-lg leading-relaxed mb-12 mx-[50px]">For guests traveling internationally, the nearest airport options are:</p>
            
            <div className="space-y-8 mb-12">
              {data.travel.airports.map((airport, i) => (
                <div key={i} className="relative px-6 py-10">
                  <img src={i % 2 === 0 ? "/assets/boho/frame-flower.png" : "/assets/boho/frame-shell.png"} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full select-none pointer-events-none" />
                  {i === 0 && <img src="/assets/boho/travel-suitcase.png" alt="" aria-hidden="true" className="absolute -top-8 -right-6 w-28 md:w-36 select-none pointer-events-none z-20 rotate-6" />}
                  {i === 1 && (
                    <>
                      <img src="/assets/boho/travel-tag.png" alt="" aria-hidden="true" className="absolute -top-10 -left-2 w-14 md:w-16 select-none pointer-events-none z-20 -rotate-12" />
                      <img src="/assets/boho/travel-passport.png" alt="" aria-hidden="true" className="absolute -top-6 -right-2 w-14 md:w-16 select-none pointer-events-none z-20" />
                    </>
                  )}
                  <div className="relative z-10">
                    <p className="font-display text-4xl md:text-5xl text-sage-dark leading-none mb-3 tracking-[0.08em]">{airport.code}</p>
                    <p className="text-sage-dark font-body text-sm md:text-base">{airport.name}</p>
                    <p className="text-sage-dark/60 font-body text-[11px] uppercase tracking-[0.28em] mt-2">• {airport.location} •</p>
                  </div>
                </div>
              ))}
            </div>

            <img src="/assets/boho/palm-divider.png" alt="" aria-hidden="true" className="mx-auto mt-4 w-48 h-auto select-none pointer-events-none" />
          </div>
        </section>

        {/* Section 5: FAQ */}
        <section className="bg-ivory py-20 md:py-28 text-center bg-background">
          <div className="max-w-md md:max-w-lg mx-auto px-8 md:px-10 relative">
            <img src="/assets/boho/faq-frame.png" alt="" aria-hidden="true" className="absolute -top-4 md:-top-8 inset-x-0 w-full h-[760px] md:h-[780px] object-contain object-top pointer-events-none select-none z-0" />
            <div className="relative z-10 pb-8 px-4 md:px-8 mx-[20px] pt-[70px]">
              <div className="text-center mb-8">
                <h2 className="font-display text-3xl md:text-4xl text-sage-dark leading-tight">Frequently Asked Questions</h2>
              </div>
              <div className="divide-y divide-sage-dark/15">
                {data.faqs.map((faq, i) => (
                  <div key={i} className="group">
                    <button type="button" className="w-full py-5 flex items-center justify-between text-left group">
                      <span className="text-sage-dark font-body text-base md:text-lg pr-4">{faq.question}</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down w-5 h-5 text-sage-dark/60 transition-transform duration-300 flex-shrink-0 group-hover:rotate-180"><path d="m6 9 6 6 6-6"></path></svg>
                    </button>
                    <div className="hidden group-focus-within:block pb-5 text-left text-sage-dark/70 font-body text-sm md:text-base">
                      {faq.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: RSVP Form */}
        <section id="rsvp" className="relative bg-ivory pt-16 md:pt-20 overflow-hidden">
          <div className="max-w-2xl mx-auto px-10 md:px-12 relative pb-0">
            <img src="/assets/boho/rsvp-frame.png" alt="" aria-hidden="true" className="absolute inset-x-0 -top-16 md:-top-24 w-full h-[calc(100%+4rem)] md:h-[calc(100%+6rem)] object-fill pointer-events-none select-none z-0" />
            <img src="/assets/boho/rsvp-fruit.png" alt="" aria-hidden="true" className="absolute -right-2 md:-right-6 top-[22%] w-24 md:w-36 pointer-events-none select-none z-20" />
            <img src="/assets/boho/rsvp-surfboard.png" alt="" aria-hidden="true" className="absolute -left-4 md:-left-8 bottom-[2%] w-28 md:w-40 pointer-events-none select-none z-20" />
            <img src="/assets/boho/rsvp-coral.png" alt="" aria-hidden="true" className="absolute -right-2 md:-right-6 -bottom-2 w-28 md:w-40 pointer-events-none select-none z-20" />
            <div className="relative z-10">
              <div className="text-center mb-10">
                <h2 className="section-heading mt-0 pt-[20px] mx-[70px]">Kindly Let Us Know</h2>
              </div>
              <div className="card-refined p-8 pb-10">
                <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="text-sm leading-none text-sage-dark font-medium" htmlFor="fullName">Full name</label>
                    <input className="flex h-10 w-full rounded-md border px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:text-sm mt-2 bg-ivory border-gold/30 text-sage-dark placeholder:text-sage-dark/50 focus:border-gold" id="fullName" required maxLength={120} placeholder="Enter your full name" />
                  </div>
                  <div>
                    <label className="text-sage-dark font-medium text-base">Are you likely to attend?</label>
                    <div role="radiogroup" className="flex flex-col gap-3 mt-3">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input type="radio" name="attend" className="accent-gold h-4 w-4" defaultChecked />
                        <span className="text-sm font-medium text-sage-dark">Yes, I plan to be there</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input type="radio" name="attend" className="accent-gold h-4 w-4" />
                        <span className="text-sm font-medium text-sage-dark">Regretfully, I cannot attend</span>
                      </label>
                    </div>
                  </div>
                  <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-gold/30 h-12 px-4 py-2 w-full gap-2 text-white font-medium tracking-[0.2em] uppercase text-xs bg-gold hover:bg-gold-dark transition-colors shadow-md" type="submit">
                    Send Response
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="relative -mt-px w-full h-36 md:h-72 lg:h-96 overflow-hidden bg-ivory">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              preload="auto" 
              poster="/assets/boho/rsvp-waves-poster.jpg" 
              className="absolute inset-0 block h-full w-full object-cover object-bottom" 
              src="/assets/boho/rsvp-waves-video.mp4" 
            />
          </div>
        </section>

        {/* Section 7: Footer */}
        <footer className="bg-ivory py-20 md:py-28 text-center pb-[10px] px-4 relative overflow-hidden pt-[20px]">
          <div className="relative mx-auto w-full max-w-[420px] md:max-w-[520px]" style={{ aspectRatio: '885 / 1200' }}>
            <img src="/assets/boho/footer-frame.png" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none" />
            <div className="absolute inset-0 flex flex-col items-center px-[14%] pt-[10%] pb-[14%]">
              <img src="/assets/boho/footer-monogram.png" alt="" aria-hidden="true" className="w-[18%] md:w-[20%] h-auto object-contain shrink-0 select-none" />
              <p className="font-script md:text-6xl text-sage-dark leading-none mt-[8%] whitespace-nowrap text-5xl">{data.couple.bride} & {data.couple.groom}</p>
              <div className="mt-[10%] font-body tracking-[0.3em] text-gold-dark text-xs md:text-sm leading-relaxed">
                <div>SEPTEMBER</div>
                <div>2026</div>
              </div>
              <img src="/assets/boho/footer-starfish.png" alt="" aria-hidden="true" className="w-[18%] md:w-[20%] h-auto object-contain shrink-0 mt-[6%] select-none" />
              <div className="mt-auto pt-[6%] text-sage-dark font-body text-xs md:text-sm">
                <p>Made with love by</p>
                <a href="https://www.thedigitalyes.com" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2 hover:text-gold transition-colors">The Digital Yes</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
      
      {/* Floating Audio Button */}
      <button 
        onClick={toggleMute}
        className="fixed bottom-6 right-6 z-[60] w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm border border-gold/30 shadow-lg flex items-center justify-center text-sage-dark hover:bg-white hover:scale-110 transition-all duration-300" 
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-volume-x w-5 h-5"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path><line x1="22" y1="9" x2="16" y2="15"></line><line x1="16" y1="9" x2="22" y2="15"></line></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-volume-2 w-5 h-5"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path><path d="M16 9a5 5 0 0 1 0 6"></path><path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path></svg>
        )}
      </button>
    </div>
  );
}

