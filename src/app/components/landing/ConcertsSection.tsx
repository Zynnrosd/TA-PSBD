import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Concert } from "../../context/DataContext";
import { formatIDR } from "../../utils/format";

interface ConcertsSectionProps {
  concerts: Concert[];
  title?: string;
  showViewAll?: boolean;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

export function ConcertsSection({ 
  concerts, 
  title = "new concerts",
  showViewAll = true 
}: ConcertsSectionProps) {
  if (concerts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 lg:py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex items-baseline justify-between mb-12"
        >
          <div className="flex items-baseline gap-4">
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900"
            >
              {title}
            </motion.h2>
            {showViewAll && (
              <motion.span 
                variants={fadeInUp}
                className="text-sm text-neutral-400 underline cursor-pointer hover:text-neutral-600 transition-colors"
              >
                (watch all)
              </motion.span>
            )}
          </div>
          <motion.div variants={fadeInUp}>
            <ArrowUpRight className="w-6 h-6 text-neutral-900" />
          </motion.div>
        </motion.div>

        {/* Concert Grid - 4 columns */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6"
        >
          {concerts.map((concert) => (
            <ConcertCard key={concert.id} concert={concert} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ConcertCard({ concert }: { concert: Concert }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="group"
    >
      <Link to={`/concerts/${concert.id}`} className="block">
        {/* Image Container - Square aspect ratio */}
        <div className="relative aspect-square overflow-hidden bg-neutral-100 mb-3">
          <motion.img
            src={concert.image}
            alt={concert.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          
          {/* Status Badge */}
          {concert.status === "sold_out" && (
            <div className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-xs font-medium rounded">
              Sold Out
            </div>
          )}
          {concert.availableSeats < 10 && concert.status !== "sold_out" && (
            <div className="absolute top-3 left-3 px-2 py-1 bg-amber-500 text-white text-xs font-medium rounded">
              {concert.availableSeats} left
            </div>
          )}
        </div>
        
        {/* Info Row */}
        <div className="flex items-center justify-between py-2 border-b border-neutral-200">
          <span className="text-sm text-neutral-600 truncate flex-1">
            {concert.artist} — {concert.title}
          </span>
          <span className="text-sm font-medium text-neutral-900 ml-4">
            {formatIDR(concert.price)}
          </span>
        </div>
        
        {/* Date */}
        <p className="text-xs text-neutral-400 mt-2">
          {new Date(concert.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
          })} · {concert.city}
        </p>
      </Link>
    </motion.div>
  );
}
