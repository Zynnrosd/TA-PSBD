import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="inline-block text-xs font-medium tracking-widest text-neutral-500 uppercase mb-12"
        >
          Our Impact
        </motion.span>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {/* Card 1 - Solid Black */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-neutral-900 rounded-2xl p-8 lg:p-10"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <span className="text-neutral-900 text-sm font-bold">+</span>
              </div>
            </div>
            <div className="text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-3">
              <AnimatedCounter target={500} suffix="K" />
              <span className="text-3xl lg:text-4xl ml-1">tickets</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              ConcertHub rapidly attracted a substantial user base with over 500,000 tickets sold
              within its first year of operation.
            </p>
          </motion.div>

          {/* Card 2 - White */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-2xl p-8 lg:p-10"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center">
                <span className="text-white text-sm font-bold">%</span>
              </div>
            </div>
            <div className="text-5xl lg:text-6xl font-semibold text-neutral-900 tracking-tight mb-3">
              <AnimatedCounter target={98} suffix="%" />
            </div>
            <p className="text-neutral-500 text-sm leading-relaxed">
              Users enjoy faster booking experience and seamless ticket delivery with our platform.
            </p>
          </motion.div>

          {/* Card 3 - Outlined */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border border-neutral-700 rounded-2xl p-8 lg:p-10"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-full border border-neutral-600 flex items-center justify-center">
                <span className="text-neutral-400 text-sm font-bold">+</span>
              </div>
            </div>
            <div className="text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-3">
              <AnimatedCounter target={100} suffix="+" />
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              A network of over 100 partner venues worldwide, bringing you the best live music
              experiences.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
