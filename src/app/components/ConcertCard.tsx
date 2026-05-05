import { motion } from "motion/react";
import { Link } from "react-router";
import { Heart } from "lucide-react";
import { Concert } from "../context/DataContext";
import { useFavorites } from "../context/FavoritesContext";
import { formatIDR } from "../utils/format";

interface ConcertCardProps {
  concert: Concert;
  showFavorite?: boolean;
}

export function ConcertCard({ concert, showFavorite = true }: ConcertCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const soldOut = concert.availableSeats === 0;
  const lowAvailability = concert.availableSeats < 10 && !soldOut;
  const favorited = isFavorite(concert.id);

  return (
    <motion.div
      className="group"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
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
          
          {/* Status Badge - Sold Out */}
          {soldOut && (
            <div className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-xs font-medium rounded">
              Sold Out
            </div>
          )}
          {/* Status Badge - Low Availability */}
          {lowAvailability && (
            <div className="absolute top-3 left-3 px-2 py-1 bg-amber-500 text-white text-xs font-medium rounded">
              {concert.availableSeats} left
            </div>
          )}

          {/* Favorite Button - Top Right */}
          {showFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(concert.id);
              }}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-10"
            >
              <Heart 
                className={`w-4 h-4 transition-colors ${
                  favorited 
                    ? "fill-black text-black" 
                    : "text-slate-400 hover:text-slate-600"
                }`} 
              />
            </button>
          )}
        </div>
        
        {/* Info Row - Artist + Title + Price with border-bottom */}
        <div className="flex items-center justify-between py-2 border-b border-neutral-200">
          <span className="text-sm text-neutral-600 truncate flex-1">
            {concert.artist} — {concert.title}
          </span>
          <span className="text-sm font-medium text-neutral-900 ml-4">
            {formatIDR(concert.price)}
          </span>
        </div>
        
        {/* Date and City */}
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
