import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { Link } from 'react-router';

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
// AKU GANTENG
  // Scroll-triggered rotation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative py-24 lg:py-32 bg-[#FAFAFA] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 order-2 lg:order-1"
          >
            {/* Section Label */}
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block text-xs font-medium tracking-widest text-neutral-400 uppercase"
            >
              What Is
            </motion.span>

            {/* Main Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tighter leading-[0.9] text-neutral-900"
            >
              CONCERTHUB
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg text-neutral-500 max-w-md leading-relaxed"
            >
              We are more than just a ticketing platform; we are your trusted partner in navigating
              the world of live music. From intimate venues to stadium shows, we connect you with
              unforgettable moments.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Link
                to="/explore"
                className="group inline-flex items-center gap-4 pl-8 pr-2 py-2 border border-neutral-900 rounded-full hover:bg-neutral-900 hover:text-white transition-all duration-300"
              >
                <span className="text-base font-medium">Explore concerts</span>
                <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center group-hover:bg-white group-hover:text-neutral-900 transition-all duration-300">
                  <ArrowDownRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </div>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Content - Scroll-Rotating Vinyl Record */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[450px] lg:h-[450px]">
              {/* Vinyl Record with Scroll Rotation */}
              <motion.div style={{ rotate }} className="absolute inset-0 rounded-full shadow-2xl">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `conic-gradient(from 0deg, #1a1a1a, #0a0a0a, #1a1a1a, #0a0a0a, #1a1a1a)`,
                  }}
                >
                  {/* Record Grooves */}
                  <div className="absolute inset-4 rounded-full border border-neutral-700/40" />
                  <div className="absolute inset-8 rounded-full border border-neutral-700/40" />
                  <div className="absolute inset-12 rounded-full border border-neutral-700/40" />
                  <div className="absolute inset-16 rounded-full border border-neutral-700/40" />
                  <div className="absolute inset-20 rounded-full border border-neutral-700/40" />
                  <div className="absolute inset-24 rounded-full border border-neutral-700/40" />
                  <div className="absolute inset-28 rounded-full border border-neutral-700/40" />

                  {/* Center Label */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-white flex items-center justify-center shadow-lg">
                      <div className="w-3 h-3 rounded-full bg-neutral-900" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Reflection/Shine Effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />

              {/* Floating decorative elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-neutral-200"
              />
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-6 -left-6 w-12 h-12 rounded-full bg-neutral-100"
              />

              {/* Music Note Decoration */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -top-8 left-1/4 text-neutral-300 text-4xl"
              >
                ♪
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                className="absolute -bottom-4 right-1/4 text-neutral-200 text-3xl"
              >
                ♫
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
