import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { Concert } from "../../context/DataContext";

interface HeroSectionProps {
  concerts: Concert[];
}

export function HeroSection({ concerts }: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  // Get top 5 active concerts sorted by date
  const featuredConcerts = concerts
    .filter(c => c.status === "active")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % featuredConcerts.length);
  }, [featuredConcerts.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + featuredConcerts.length) % featuredConcerts.length);
  }, [featuredConcerts.length]);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (!isAutoPlaying || featuredConcerts.length <= 1) {return;}
    
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide, featuredConcerts.length]);

  const currentConcert = featuredConcerts[currentIndex];

  if (featuredConcerts.length === 0) {
    return (
      <section className="relative min-h-screen bg-neutral-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-3xl font-semibold mb-4">No upcoming concerts</h2>
          <p className="text-neutral-400">Check back soon for new events</p>
        </div>
      </section>
    );
  }

  return (
    <section 
      className="relative min-h-screen bg-neutral-900 overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background Image with Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentConcert.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={currentConcert.image}
            alt={currentConcert.title}
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/60 to-neutral-900/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-end pb-24 lg:pb-32">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            {/* Left: Concert Info */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentConcert.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                {/* Artist */}
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-sm font-medium tracking-widest text-neutral-400 uppercase"
                >
                  {currentConcert.artist}
                </motion.p>
                
                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-semibold tracking-tighter leading-[0.9] text-white"
                >
                  {currentConcert.title}
                </motion.h1>

                {/* Date & Venue */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="flex items-center gap-4 text-neutral-300"
                >
                  <span className="text-base">
                    {new Date(currentConcert.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric"
                    })}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-neutral-500" />
                  <span className="text-base">{currentConcert.venue}</span>
                </motion.div>

                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Link
                    to={`/concerts/${currentConcert.id}`}
                    className="group inline-flex items-center gap-3 pl-8 pr-2 py-2 bg-white text-neutral-900 rounded-full hover:bg-neutral-100 transition-all duration-300"
                  >
                    <span className="text-sm font-medium">Book tickets</span>
                    <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center group-hover:bg-black transition-colors">
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Right: Navigation & Counter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col items-start lg:items-end gap-6"
            >
              {/* Counter */}
              <div className="flex items-baseline gap-2 text-white">
                <span className="text-4xl font-semibold tracking-tight">
                  {String(currentIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-lg text-neutral-500">/</span>
                <span className="text-lg text-neutral-500">
                  {String(featuredConcerts.length).padStart(2, "0")}
                </span>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-3">
                <button
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  aria-label="Previous concert"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  aria-label="Next concert"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Dots */}
              <div className="flex items-center gap-2">
                {featuredConcerts.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? "w-8 bg-white" 
                        : "w-1.5 bg-white/30 hover:bg-white/50"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
