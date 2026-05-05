import { motion } from 'motion/react';
import { ArrowRight, Shield, Clock, Wallet, Bell } from 'lucide-react';

const features = [
  {
    number: '01',
    title: 'Secure Ticket Booking',
    description: 'Advanced encryption and fraud protection for all transactions',
    icon: Shield,
  },
  {
    number: '02',
    title: 'Real-Time Seat Selection',
    description: 'Interactive venue maps with live availability updates',
    icon: Clock,
  },
  {
    number: '03',
    title: 'Digital Ticket Wallet',
    description: 'All your tickets in one place, accessible offline',
    icon: Wallet,
  },
  {
    number: '04',
    title: 'Instant Notifications',
    description: 'Get alerts for presales, lineup changes, and event updates',
    icon: Bell,
  },
];

export function FeaturesSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-xs font-medium tracking-widest text-neutral-400 uppercase mb-4">
              Features
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 leading-[1.1]">
              ALL-IN-ONE PLATFORM
              <br />
              FOR CONCERTS
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-end"
          >
            <p className="text-neutral-500 text-lg max-w-md">
              Simplify your concert experience by securely booking tickets, managing your digital
              wallet, and getting real-time updates.
            </p>
          </motion.div>
        </div>

        {/* Features Grid with Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Features List */}
          <div className="space-y-0">
            {features.map((feature, index) => (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group border-t border-neutral-200 py-6 cursor-pointer"
              >
                <div className="flex items-start gap-6">
                  <span className="text-sm font-medium text-neutral-400 w-8">{feature.number}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors">
                        {feature.title}
                      </h3>
                      <ArrowRight className="w-5 h-5 text-neutral-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-sm text-neutral-500">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Ticket Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center"
          >
            <div className="relative bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm">
              {/* Ticket Header */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-medium text-neutral-400 tracking-widest uppercase">
                  Latest Booking
                </span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-neutral-900" />
                  <div className="w-2 h-2 rounded-full bg-neutral-300" />
                  <div className="w-2 h-2 rounded-full bg-neutral-300" />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-neutral-900 font-medium">87%</span>
                  <span className="text-neutral-400">Success</span>
                  <span className="text-neutral-400">14%</span>
                  <span className="text-neutral-400">Pending</span>
                </div>
                <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                  <div className="h-full w-[87%] bg-neutral-900 rounded-full" />
                </div>
              </div>

              {/* Ticket Items */}
              <div className="space-y-4">
                {[
                  {
                    name: 'Arctic Monkeys',
                    date: '4 July 2025',
                    status: 'Confirmed',
                    color: 'bg-green-500',
                  },
                  {
                    name: 'The Weeknd',
                    date: '3 July 2025',
                    status: 'Confirmed',
                    color: 'bg-green-500',
                  },
                  {
                    name: 'Tame Impala',
                    date: '2 July 2025',
                    status: 'Pending',
                    color: 'bg-amber-500',
                  },
                ].map((ticket, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-neutral-50 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center">
                      <span className="text-xs font-medium text-neutral-600">
                        {ticket.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-neutral-900 truncate">{ticket.name}</p>
                      <p className="text-xs text-neutral-400">{ticket.date}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-[10px] font-medium text-white ${ticket.color}`}
                    >
                      {ticket.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Decorative Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-4 -right-4 w-12 h-12 rounded-full border-2 border-neutral-200 flex items-center justify-center"
              >
                <div className="w-3 h-3 rounded-full bg-neutral-900" />
              </motion.div>
            </div>

            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-200/50 via-transparent to-neutral-200/30 rounded-full blur-3xl -z-10 scale-150" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
