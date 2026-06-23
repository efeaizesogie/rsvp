"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RSVPPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attending: "yes",
    guests: 1,
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="relative min-h-screen bg-[#fdfbf7] flex flex-col items-center justify-center py-20 px-6 overflow-hidden">
      {/* Background Image with Parallax effect */}
      <div 
        className="absolute inset-0 z-0 scale-110 opacity-40 grayscale-[20%]"
        style={{
          backgroundImage: "url('/images/rsvp-bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(2px)'
        }}
      />
      
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-white/20 z-0" />

      {/* Back Button */}
      <a 
        href="/"
        className="absolute top-8 left-8 z-20 flex items-center gap-2 text-gold/60 hover:text-gold transition-colors font-serif-alt italic"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Catalogue
      </a>

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 w-full max-w-2xl glass p-10 md:p-16 rounded-[40px] shadow-2xl border border-white/40"
          >
            <div className="text-center mb-12">
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="font-script text-3xl text-gold mb-4 block"
              >
                Kindly Respond
              </motion.span>
              <h1 className="font-serif text-5xl md:text-6xl font-light tracking-tight text-[#2a2a2a] mb-6">
                Ethereal Blooms
              </h1>
              <div className="w-20 h-[1px] bg-gold/50 mx-auto mb-8" />
              <p className="font-serif-alt text-lg text-[#555] italic">
                Saturday, June 21st, 2025
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold/80 block ml-1">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-transparent border-b border-gold/20 py-3 px-1 focus:outline-none focus:border-gold transition-colors font-serif-alt text-lg italic"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold/80 block ml-1">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-transparent border-b border-gold/20 py-3 px-1 focus:outline-none focus:border-gold transition-colors font-serif-alt text-lg italic"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-6">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold/80 block ml-1">
                  Will you be attending?
                </label>
                <div className="flex gap-12">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="attending"
                      className="hidden"
                      checked={formData.attending === "yes"}
                      onChange={() => setFormData({ ...formData, attending: "yes" })}
                    />
                    <div className={`w-5 h-5 rounded-full border border-gold flex items-center justify-center transition-all ${formData.attending === "yes" ? "bg-gold ring-4 ring-gold/10" : "bg-transparent"}`}>
                      {formData.attending === "yes" && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                    <span className="font-serif-alt text-lg italic group-hover:text-gold transition-colors">Accept with pleasure</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="attending"
                      className="hidden"
                      checked={formData.attending === "no"}
                      onChange={() => setFormData({ ...formData, attending: "no" })}
                    />
                    <div className={`w-5 h-5 rounded-full border border-gold flex items-center justify-center transition-all ${formData.attending === "no" ? "bg-gold ring-4 ring-gold/10" : "bg-transparent"}`}>
                      {formData.attending === "no" && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                    <span className="font-serif-alt text-lg italic group-hover:text-gold transition-colors">Decline with regret</span>
                  </label>
                </div>
              </div>

              {formData.attending === "yes" && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-2"
                >
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold/80 block ml-1">
                    Number of Guests
                  </label>
                  <select
                    className="w-full bg-transparent border-b border-gold/20 py-3 px-1 focus:outline-none focus:border-gold transition-colors font-serif-alt text-lg italic appearance-none cursor-pointer"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                  >
                    {[1, 2, 3, 4].map(n => (
                      <option key={n} value={n} className="bg-white text-black">{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </motion.div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold/80 block ml-1">
                  Message for the Couple
                </label>
                <textarea
                  placeholder="Share a wish or dietary requirements..."
                  className="w-full bg-transparent border-b border-gold/20 py-3 px-1 focus:outline-none focus:border-gold transition-colors font-serif-alt text-lg italic resize-none h-24"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div className="pt-8">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full premium-gradient text-white py-5 rounded-2xl font-serif text-xl tracking-widest uppercase hover:shadow-xl hover:scale-[1.01] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send RSVP"
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 w-full max-w-lg glass p-16 rounded-[40px] text-center shadow-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 12, delay: 0.2 }}
              className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-gold/20"
            >
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
            <span className="font-script text-3xl text-gold mb-2 block">Thank You</span>
            <h2 className="font-serif text-4xl text-[#2a2a2a] mb-6">Response Received</h2>
            <p className="font-serif-alt text-lg text-[#666] italic leading-relaxed">
              We've received your RSVP for {formData.name}. We can't wait to celebrate this special day with you!
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-12 text-gold font-bold tracking-widest text-xs uppercase border-b border-gold/30 hover:border-gold transition-colors pb-1"
            >
              Back to form
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-12 text-[10px] uppercase tracking-[0.4em] font-bold text-gold/60 relative z-10">
        The Digital RSVP • 2025
      </div>
    </div>
  );
}
