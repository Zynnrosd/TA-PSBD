import { motion } from 'motion/react';
import { Music, Radio, Mic2, Headphones, Volume2, Disc } from 'lucide-react';

const partners = [
  { name: 'Spotify', icon: Music, size: 'large' },
  { name: 'Apple Music', icon: Radio, size: 'small' },
  { name: 'Ticketmaster', icon: Mic2, size: 'small' },
  { name: 'SoundCloud', icon: Headphones, size: 'small' },
  { name: 'Bandcamp', icon: Volume2, size: 'small' },
  { name: 'Vinyl Me', icon: Disc, size: 'large' },
];

export function PartnersSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-xs font-medium tracking-widest text-neutral-400 uppercase mb-4">
              Our Trusted Partners
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 leading-[1.1]">
              REAL-TIME EVENT
              <br />
              MONITORING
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
              Just like us, ConcertHub believes in building long-term relationships with venues.
              Their focus on customer service aligns perfectly with our own values.
            </p>
          </motion.div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {/* Stat Card - Large */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-neutral-900 rounded-2xl p-8 flex flex-col justify-between min-h-[200px] lg:min-h-[240px]"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <span className="text-white text-lg">✦</span>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-semibold text-white tracking-tight mb-2">
                98<span className="text-2xl lg:text-3xl">%</span>
              </div>
              <p className="text-neutral-400 text-sm">
                Partners are happy with our collaboration, noting increased efficiency and mutual
                growth since joining us.
              </p>
            </div>
          </motion.div>

          {/* Partner Cards */}
          {partners.slice(0, 2).map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index + 1) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-neutral-100 rounded-2xl p-8 flex items-center justify-center min-h-[200px] lg:min-h-[240px] hover:bg-neutral-200 transition-colors"
            >
              <div className="text-center">
                <partner.icon className="w-12 h-12 mx-auto mb-3 text-neutral-400" />
                <span className="text-neutral-600 font-medium">{partner.name}</span>
              </div>
            </motion.div>
          ))}

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-2 lg:col-span-1 bg-neutral-900 rounded-2xl p-8 flex flex-col justify-between min-h-[200px] lg:min-h-[240px]"
          >
            <div>
              <h3 className="text-white font-semibold text-lg mb-2">
                CREATING IMPACTFUL SOLUTIONS AND LASTING PARTNERSHIPS
              </h3>
            </div>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-white text-neutral-900 rounded-full text-sm font-medium hover:bg-neutral-100 transition-colors w-fit">
              LET&apos;S WORK TOGETHER
            </button>
          </motion.div>

          {/* More Partner Cards */}
          {partners.slice(2).map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index + 4) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-neutral-100 rounded-2xl p-8 flex items-center justify-center min-h-[200px] lg:min-h-[240px] hover:bg-neutral-200 transition-colors"
            >
              <div className="text-center">
                <partner.icon className="w-12 h-12 mx-auto mb-3 text-neutral-400" />
                <span className="text-neutral-600 font-medium">{partner.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
