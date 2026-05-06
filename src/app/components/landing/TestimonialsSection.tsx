import { motion, AnimatePresence } from 'motion/react';
import { useState, useCallback, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote:
      'ConcertHub has completely transformed the way I discover live music. The real-time updates and personalized recommendations have been invaluable.',
    author: 'Sarah Mitchell',
    role: 'Music Enthusiast',
    avatar: 'SM',
  },
  {
    id: 2,
    quote:
      'The ticket booking experience is seamless. I love how easy it is to manage all my tickets in one place, even offline.',
    author: 'James Rodriguez',
    role: 'Concert Collector',
    avatar: 'JR',
  },
  {
    id: 3,
    quote:
      'As a venue manager, partnering with ConcertHub has significantly increased our ticket sales and improved customer satisfaction.',
    author: 'Emily Chen',
    role: 'Venue Manager, The Apollo',
    avatar: 'EC',
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextTestimonial = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setCurrentIndex(prev => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Auto-rotate every 6 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextTestimonial]);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      className="py-16 lg:py-24 bg-[#FAFAFA]"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="inline-block text-xs font-medium tracking-widest text-neutral-400 uppercase mb-12"
        >
          What They Say About Us
        </motion.span>

        {/* Quote Container */}
        <div className="relative">
          {/* Large Quote Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="absolute -top-4 right-0 lg:right-12 text-neutral-200"
          >
            <Quote className="w-16 h-16 lg:w-24 lg:h-24" />
          </motion.div>

          {/* Quote Content */}
          <div className="max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <blockquote className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-medium text-neutral-900 leading-tight mb-12">
                  &ldquo;{currentTestimonial.quote}&rdquo;
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-neutral-200 flex items-center justify-center">
                    <span className="text-neutral-900 text-sm font-medium">
                      {currentTestimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <p className="text-neutral-900 font-medium">{currentTestimonial.author}</p>
                    <p className="text-neutral-500 text-sm">{currentTestimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-4 mt-12">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-900 hover:bg-neutral-100 transition-colors"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-900 hover:bg-neutral-100 transition-colors"
              aria-label="Next testimonial"
            >
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Progress Dots */}
            <div className="flex items-center gap-2 ml-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-neutral-900'
                      : 'w-1.5 bg-neutral-300 hover:bg-neutral-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
