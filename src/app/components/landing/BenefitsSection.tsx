import { motion } from 'motion/react';
import { ArrowRight, Star, Plane, Ticket, Headphones } from 'lucide-react';
import { Link } from 'react-router';

const benefits = [
  {
    icon: Star,
    title: 'Get exclusive presale access to major events',
  },
  {
    icon: Plane,
    title: 'Access exclusive travel packages and hotel deals',
  },
  {
    icon: Ticket,
    title: 'No hidden fees — transparent pricing guaranteed',
  },
  {
    icon: Headphones,
    title: '24/7 dedicated customer support for all users',
  },
];

export function BenefitsSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: ConcertHub Logo Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:justify-start"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] lg:w-[450px] lg:h-[450px]">
              {/* Main Logo Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <img
                  src="/android-chrome-512x512.png"
                  alt="ConcertHub"
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Section Label */}
            <span className="inline-block text-xs font-medium tracking-widest text-neutral-500 uppercase">
              Benefits
            </span>

            {/* Headline */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.1]">
              YOUR CONCERT
              <br />
              EXPERIENCE
            </h2>

            {/* Benefits List */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center group-hover:border-white transition-colors">
                    <benefit.icon className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-neutral-300 text-sm lg:text-base">{benefit.title}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Link
                to="/explore"
                className="group inline-flex items-center gap-3 pl-8 pr-2 py-2 bg-white text-neutral-900 rounded-full hover:bg-neutral-100 transition-all duration-300"
              >
                <span className="text-sm font-medium">Learn More</span>
                <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center group-hover:bg-black transition-colors">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
