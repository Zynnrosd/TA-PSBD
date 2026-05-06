import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { Heart, Music2, ArrowRight } from "lucide-react";
import { useData } from "../context/DataContext";
import { useFavorites } from "../context/FavoritesContext";
import { PageTransition } from "../components/PageTransition";
import { ConcertCard } from "../components/ConcertCard";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../components/ui/pagination";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

const ITEMS_PER_PAGE = 12;

export function FavoritesPage() {
  const { concerts } = useData();
  const { favorites } = useFavorites();
  const [currentPage, setCurrentPage] = useState(1);

  const favoriteConcerts = concerts.filter((c) => favorites.includes(c.id));

  // Pagination logic
  const totalPages = Math.ceil(favoriteConcerts.length / ITEMS_PER_PAGE);
  const paginatedConcerts = favoriteConcerts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    
    return pages;
  };

  return (
    <PageTransition className="relative min-h-screen bg-[#FAFAFA] selection:bg-zinc-900 selection:text-white overflow-x-hidden">
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <h1 className="text-zinc-900 text-4xl md:text-5xl font-medium tracking-tight mb-2">
              Saved Favorites
              {favoriteConcerts.length > 0 && (
                <span className="ml-3 text-lg font-medium text-zinc-400 align-top">
                  ({favoriteConcerts.length})
                </span>
              )}
            </h1>
            <p className="text-zinc-500 text-base font-normal">
              Your curated collection of must-see concerts
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-zinc-300 rounded-full text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 text-sm font-medium transition-all duration-300 group"
          >
            <Music2 className="w-4 h-4" /> 
            Browse Events
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.header>

        {/* Content */}
        <div className="flex-1">
          {favoriteConcerts.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              {/* Results Count */}
              <div className="mb-6 text-sm text-zinc-500">
                Showing {paginatedConcerts.length} of {favoriteConcerts.length} favorites
              </div>

              {/* Grid */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {paginatedConcerts.map((concert) => (
                  <motion.div key={concert.id} variants={itemVariants}>
                    <ConcertCard concert={concert} />
                  </motion.div>
                ))}
              </motion.div>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-12 flex justify-center"
                >
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                          className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>

                      {getPageNumbers().map((page, index) => (
                        <PaginationItem key={index}>
                          {page === '...' ? (
                            <PaginationEllipsis />
                          ) : (
                            <PaginationLink
                              onClick={() => setCurrentPage(page as number)}
                              isActive={currentPage === page}
                              className="cursor-pointer"
                            >
                              {page}
                            </PaginationLink>
                          )}
                        </PaginationItem>
                      ))}

                      <PaginationItem>
                        <PaginationNext
                          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                          className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col items-center justify-center py-20 px-6"
    >
      {/* Clean geometric illustration */}
      <div className="relative mb-8">
        <div className="w-24 h-24 border-2 border-zinc-200 rotate-45 flex items-center justify-center rounded-lg">
          <div className="w-16 h-16 border border-zinc-300 rotate-0 rounded-md" />
        </div>
        <Heart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-zinc-400" />
      </div>

      <h2 className="text-zinc-900 text-2xl font-light tracking-tight mb-2">
        No favorites yet
      </h2>
      <p className="text-zinc-500 text-sm font-normal mb-8 max-w-sm text-center">
        Browse concerts and tap the heart icon to save them here.
      </p>

      <Link
        to="/explore"
        className="inline-flex items-center gap-3 px-6 py-3 bg-zinc-900 text-white text-sm font-medium rounded-full hover:bg-zinc-700 transition-colors duration-300 group"
      >
        <Music2 className="w-4 h-4" />
        Discover Concerts
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </motion.div>
  );
}
