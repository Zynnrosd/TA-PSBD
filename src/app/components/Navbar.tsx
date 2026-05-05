import { Link, useNavigate, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  LogOut,
  Ticket,
  Heart,
  ShoppingCart,
  User,
  Compass,
  X,
  ChevronDown,
  Home,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useFavorites } from '../context/FavoritesContext';
import { cn } from '../components/ui/utils';
import type { Profile } from '../context/AuthContext';

// Unified Navbar - Scroll-based behavior with standard header → floating pill
export function Navbar() {
  const { currentUser, logout } = useAuth();
  const { getPendingTickets, getUserTickets } = useData();
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const bookedCount = currentUser ? getUserTickets(currentUser.id).length : 0; // For My Tickets
  const pendingCount = currentUser ? getPendingTickets(currentUser.id).length : 0; // For Cart
  const favCount = favorites.length;
  const isLoggedIn = !!currentUser;

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  // Detect landing page for navbar styling
  const isLandingPage = location.pathname === '/';
  const isOnDarkBg = !isScrolled && isLandingPage;

  const handleToggle = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const handleCloseMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      {/* MOBILE NAVBAR */}
      <MobileNavbar
        isOpen={isMobileMenuOpen}
        onToggle={handleToggle}
        onClose={handleCloseMobileMenu}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        bookedCount={bookedCount}
        pendingCount={pendingCount}
        favCount={favCount}
        isActive={isActive}
        onLogout={handleLogout}
      />

      {/* DESKTOP NAVBAR */}
      {/* Standard Header - Visible when NOT scrolled */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.header
            className="fixed top-0 left-0 right-0 z-40 hidden md:flex items-center justify-between px-28 py-6 bg-transparent"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Logo */}
            <Link
              to={isLoggedIn ? '/' : '/'}
              className={cn(
                'font-sans text-2xl font-semibold tracking-tight transition-colors flex items-center gap-3',
                isOnDarkBg ? 'text-white' : 'text-gray-900'
              )}
            >
              <img
                src="/favicon-32x32.png"
                alt="ConcertHub"
                className="w-8 h-8 object-contain rounded-lg"
              />
              ConcertHub
            </Link>

            {/* Nav Links - Center */}
            <nav className="flex items-center gap-2">
              {!isLoggedIn ? (
                // Public nav links
                <>
                  <StandardNavLink
                    to="/"
                    label="Home"
                    isActive={isActive('/')}
                    isOnDarkBg={isOnDarkBg}
                  />
                  <StandardNavLink
                    to="/explore"
                    label="Explore"
                    isActive={isActive('/explore')}
                    isOnDarkBg={isOnDarkBg}
                  />
                </>
              ) : (
                // User nav links
                <>
                  <StandardNavLink
                    to="/explore"
                    label="Explore"
                    isActive={isActive('/explore')}
                    isOnDarkBg={isOnDarkBg}
                  />
                  <StandardNavLink
                    to="/my-tickets"
                    label="My Tickets"
                    isActive={isActive('/my-tickets')}
                    badge={bookedCount}
                    isOnDarkBg={isOnDarkBg}
                  />
                  <StandardNavLink
                    to="/favorites"
                    label="Favorites"
                    isActive={isActive('/favorites')}
                    badge={favCount}
                    isOnDarkBg={isOnDarkBg}
                  />
                  <StandardNavLink
                    to="/cart"
                    label="Cart"
                    isActive={isActive('/cart')}
                    badge={pendingCount}
                    isOnDarkBg={isOnDarkBg}
                  />
                </>
              )}
            </nav>

            {/* Auth Section - Right */}
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(v => !v)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200"
                >
                  <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center text-sm font-medium">
                    {currentUser?.name.charAt(0).toUpperCase()}
                  </div>
                  <motion.div
                    animate={{ rotate: dropdownOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4 text-gray-600" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden z-50"
                    >
                      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {currentUser?.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{currentUser?.email}</p>
                      </div>
                      <div className="p-1">
                        <button
                          onClick={() => {
                            navigate('/profile');
                            setDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors text-left"
                        >
                          <User className="w-4 h-4 text-gray-500" />
                          My Profile
                        </button>
                        <div className="my-1 border-t border-gray-200" />
                        <button
                          onClick={() => {
                            handleLogout();
                            setDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-6 py-2.5 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2.5 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors"
                >
                  Get started
                </Link>
              </div>
            )}
          </motion.header>
        )}
      </AnimatePresence>

      {/* Floating Pill Header - Visible when Scrolled */}
      <AnimatePresence>
        {isScrolled && (
          <motion.header
            className="fixed top-6 left-0 right-0 z-50 hidden md:flex justify-center pointer-events-none"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="pointer-events-auto bg-gray-100/80 backdrop-blur-xl border border-white/20 p-1.5 rounded-full shadow-sm flex items-center gap-1">
              {/* Logo */}
              <Link
                to={isLoggedIn ? '/' : '/'}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/50 transition-colors"
              >
                <img
                  src="/favicon-32x32.png"
                  alt="ConcertHub"
                  className="w-6 h-6 object-contain rounded-md"
                />
                <span className="font-sans text-sm font-semibold tracking-tight text-gray-900">
                  ConcertHub
                </span>
              </Link>

              <div className="w-px h-4 bg-gray-300 mx-1" />

              {/* Nav Links - Different for logged in vs logged out */}
              {!isLoggedIn ? (
                // Public nav links
                <>
                  <PillNavLink to="/" label="Home" isActive={isActive('/')} icon={Home} />
                  <PillNavLink
                    to="/explore"
                    label="Explore"
                    isActive={isActive('/explore')}
                    icon={Compass}
                  />
                </>
              ) : (
                // User nav links
                <>
                  <PillNavLink
                    to="/explore"
                    label="Explore"
                    isActive={isActive('/explore')}
                    icon={Compass}
                  />
                  <PillNavLink
                    to="/my-tickets"
                    label="Tickets"
                    isActive={isActive('/my-tickets')}
                    icon={Ticket}
                    badge={bookedCount}
                  />
                  <PillNavLink
                    to="/favorites"
                    label="Favorites"
                    isActive={isActive('/favorites')}
                    icon={Heart}
                    badge={favCount}
                  />
                  <PillNavLink
                    to="/cart"
                    label="Cart"
                    isActive={isActive('/cart')}
                    icon={ShoppingCart}
                    badge={pendingCount}
                  />
                </>
              )}

              <div className="w-px h-4 bg-gray-300 mx-1" />

              {/* Auth Section */}
              {isLoggedIn ? (
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(v => !v)}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-full hover:bg-white/50 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center text-xs font-medium">
                      {currentUser?.name.charAt(0).toUpperCase()}
                    </div>
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden z-50"
                      >
                        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {currentUser?.name}
                          </p>
                          <p className="text-xs text-gray-500 truncate">{currentUser?.email}</p>
                        </div>
                        <div className="p-1">
                          <button
                            onClick={() => {
                              navigate('/profile');
                              setDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors text-left"
                          >
                            <User className="w-4 h-4 text-gray-500" />
                            My Profile
                          </button>
                          <div className="my-1 border-t border-gray-200" />
                          <button
                            onClick={() => {
                              handleLogout();
                              setDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <Link
                    to="/login"
                    className={cn(
                      'px-3 py-2 rounded-full text-sm font-medium transition-colors',
                      isOnDarkBg
                        ? 'text-white/80 hover:text-white hover:bg-white/10'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/40'
                    )}
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 rounded-full text-sm font-medium bg-black text-white hover:bg-gray-800 transition-colors"
                  >
                    Get started
                  </Link>
                </div>
              )}
            </nav>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}

// Standard Nav Link (for non-scrolled state)
interface StandardNavLinkProps {
  to: string;
  label: string;
  isActive: boolean;
  badge?: number;
  isOnDarkBg?: boolean;
}

function StandardNavLink({ to, label, isActive, badge, isOnDarkBg }: StandardNavLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
        isActive
          ? 'bg-black text-white'
          : isOnDarkBg
            ? 'text-white/80 hover:text-white hover:bg-white/10'
            : 'text-gray-600 hover:bg-gray-100'
      )}
    >
      {label}
      {badge ? (
        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-white text-black">
          {badge}
        </span>
      ) : null}
    </Link>
  );
}

// Pill Nav Link (for scrolled state)
interface PillNavLinkProps {
  to: string;
  label: string;
  isActive: boolean;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

function PillNavLink({ to, label, isActive, icon: Icon, badge }: PillNavLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        'flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200',
        isActive
          ? 'bg-white text-black shadow-sm'
          : 'text-gray-600 hover:text-gray-900 hover:bg-white/40'
      )}
    >
      <Icon className="w-4 h-4" />
      <span className="hidden lg:inline">{label}</span>
      {badge ? (
        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-black text-white">
          {badge}
        </span>
      ) : null}
    </Link>
  );
}

// Mobile Navbar Component
interface MobileNavbarProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  isLoggedIn: boolean;
  currentUser: Profile | null;
  bookedCount: number;
  pendingCount: number;
  favCount: number;
  isActive: (path: string) => boolean;
  onLogout: () => void;
}

function MobileNavbar({
  isOpen,
  onToggle,
  onClose,
  isLoggedIn,
  currentUser,
  bookedCount,
  pendingCount,
  favCount,
  isActive,
  onLogout,
}: MobileNavbarProps) {
  const navigate = useNavigate();

  return (
    <>
      {/* Mobile Header - Always Floating Pill */}
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center md:hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto bg-white/90 backdrop-blur-xl border border-gray-200/50 px-4 py-2.5 rounded-full shadow-lg flex items-center gap-4"
        >
          <Link to={isLoggedIn ? '/explore' : '/'} className="flex items-center gap-2">
            <img
              src="/favicon-32x32.png"
              alt="ConcertHub"
              className="w-6 h-6 object-contain rounded-md"
            />
            <span className="font-sans text-lg font-semibold tracking-tight text-gray-900">
              ConcertHub
            </span>
          </Link>

          <div className="w-px h-5 bg-gray-300" />

          <button
            onClick={onToggle}
            className="w-9 h-9 bg-gray-100 rounded-full flex flex-col items-center justify-center gap-1 hover:bg-gray-200 transition-colors"
            aria-label="Toggle Menu"
          >
            <div className="w-4 h-[1.5px] bg-gray-900" />
            <div className="w-4 h-[1.5px] bg-gray-900" />
          </button>
        </motion.div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-60 bg-black/50 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={onClose}
            />

            {/* Menu Panel */}
            <motion.div
              className="fixed top-0 right-0 z-70 h-full w-[85%] max-w-sm bg-white shadow-2xl md:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  {isLoggedIn ? (
                    <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center text-sm font-medium">
                      {currentUser?.name.charAt(0).toUpperCase()}
                    </div>
                  ) : (
                    <img
                      src="/favicon-32x32.png"
                      alt="ConcertHub"
                      className="w-10 h-10 object-contain rounded-lg"
                    />
                  )}
                  <div>
                    <span className="font-sans text-lg font-semibold tracking-tight text-gray-900 block">
                      {isLoggedIn ? currentUser?.name : 'Menu'}
                    </span>
                    {isLoggedIn && (
                      <span className="text-xs text-gray-500">{currentUser?.email}</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  aria-label="Close Menu"
                >
                  <X size={20} className="text-gray-900" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="p-6">
                <ul className="space-y-1">
                  {!isLoggedIn ? (
                    // Public nav links
                    <>
                      <MobileNavLink
                        to="/"
                        label="Home"
                        icon={Home}
                        isActive={isActive('/')}
                        onClick={onClose}
                        delay={0}
                      />
                      <MobileNavLink
                        to="/explore"
                        label="Explore"
                        icon={Compass}
                        isActive={isActive('/explore')}
                        onClick={onClose}
                        delay={1}
                      />
                    </>
                  ) : (
                    // User nav links
                    <>
                      <MobileNavLink
                        to="/explore"
                        label="Explore"
                        icon={Compass}
                        isActive={isActive('/explore')}
                        onClick={onClose}
                        delay={0}
                      />
                      <MobileNavLink
                        to="/my-tickets"
                        label="Tickets"
                        icon={Ticket}
                        isActive={isActive('/my-tickets')}
                        onClick={onClose}
                        delay={1}
                        badge={bookedCount}
                      />
                      <MobileNavLink
                        to="/favorites"
                        label="Favorites"
                        icon={Heart}
                        isActive={isActive('/favorites')}
                        onClick={onClose}
                        delay={2}
                        badge={favCount}
                      />
                      <MobileNavLink
                        to="/cart"
                        label="Cart"
                        icon={ShoppingCart}
                        isActive={isActive('/cart')}
                        onClick={onClose}
                        delay={3}
                        badge={pendingCount}
                      />
                    </>
                  )}
                </ul>

                {/* CTA Section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-8 space-y-3"
                >
                  {!isLoggedIn ? (
                    <>
                      <Link
                        to="/register"
                        onClick={onClose}
                        className="block w-full py-4 px-6 bg-black text-white text-center text-lg font-medium rounded-full hover:bg-gray-800 transition-colors"
                      >
                        Get started
                      </Link>
                      <Link
                        to="/login"
                        onClick={onClose}
                        className="block w-full py-4 px-6 border border-gray-300 text-gray-900 text-center text-lg font-medium rounded-full hover:bg-gray-50 transition-colors"
                      >
                        Sign in
                      </Link>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          navigate('/profile');
                          onClose();
                        }}
                        className="block w-full py-4 px-6 border border-gray-300 text-gray-900 text-center text-lg font-medium rounded-full hover:bg-gray-50 transition-colors"
                      >
                        My Profile
                      </button>
                      <button
                        onClick={() => {
                          onLogout();
                          onClose();
                        }}
                        className="block w-full py-4 px-6 bg-red-50 text-red-600 text-center text-lg font-medium rounded-full hover:bg-red-100 transition-colors"
                      >
                        Sign out
                      </button>
                    </>
                  )}
                </motion.div>
              </nav>

              {/* Footer */}
              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100">
                <p className="text-sm text-gray-400 text-center">© 2025 ConcertHub</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Mobile Nav Link Component
interface MobileNavLinkProps {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive: boolean;
  onClick: () => void;
  delay: number;
  badge?: number;
}

function MobileNavLink({
  to,
  label,
  icon: Icon,
  isActive,
  onClick,
  delay,
  badge,
}: MobileNavLinkProps) {
  return (
    <motion.li
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: delay * 0.05 + 0.1 }}
    >
      <Link
        to={to}
        onClick={onClick}
        className={cn(
          'flex items-center justify-between py-4 text-xl font-medium transition-colors border-b border-gray-100',
          isActive ? 'text-black' : 'text-gray-900 hover:text-gray-600'
        )}
      >
        <span className="flex items-center gap-3">
          <Icon className="w-5 h-5" />
          {label}
        </span>
        {badge ? (
          <span className="text-sm font-medium px-2.5 py-1 rounded-full bg-black text-white">
            {badge}
          </span>
        ) : null}
      </Link>
    </motion.li>
  );
}

// Export aliases for backward compatibility
export { Navbar as PublicNavbar };
export { Navbar as UserNavbar };
