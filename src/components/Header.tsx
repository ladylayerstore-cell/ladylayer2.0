import { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X, Heart, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { Search as SearchModal } from './Search';

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
}

// Fullscreen Menu Overlay
function MenuOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const menuItems = [
    { name: 'Bras', path: '/bras' },
    { name: 'Lingerie', path: '/lingerie' },
    { name: 'Panties', path: '/panties' },
    { name: 'Sleep & Lounge', path: '/sleep-lounge' },
    { name: 'Sets', path: '/sets' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-2xl flex items-center justify-center"
          onClick={onClose}
        >
          <motion.nav
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
            className="flex flex-col items-center gap-8"
            onClick={(e) => e.stopPropagation()}
          >
            {menuItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 + index * 0.1 }}
              >
                <Link
                  to={item.path}
                  onClick={onClose}
                  className="text-4xl text-white/80 hover:text-white hover:tracking-widest transition-all duration-300"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Header({ cartItemCount = 0, onCartClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, wishlistItems } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAccountClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAuthenticated) {
      navigate('/account');
    } else {
      navigate('/login');
    }
  };

  return (
    <>
      <header className="fixed top-0 w-full z-50 transition-all duration-300">
        {/* Glassmorphism background appears on scroll */}
        <motion.div
          className="absolute inset-0 bg-black/50 backdrop-blur-xl border-b border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isScrolled ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        ></motion.div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            {/* Logo & Brand */}
            <Link to="/" className="group flex items-center gap-3">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/30 group-hover:shadow-pink-500/60 transition-shadow duration-300"
              >
                <span className="text-white text-2xl font-serif italic">L</span>
              </motion.div>
              <span className="text-2xl tracking-[0.2em] text-white font-light group-hover:text-pink-300 transition-colors duration-300 hidden sm:block" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                LadyLayer
              </span>
            </Link>

            {/* Right Icons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchOpen(true)}
                className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                aria-label="Search"
              >
                <Search size={18} className="text-white/90" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/wishlist')}
                className="relative w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                aria-label="Wishlist"
              >
                <Heart size={18} className={isAuthenticated && wishlistItems.length > 0 ? 'fill-pink-500 text-pink-500' : 'text-white/90'} />
                {isAuthenticated && wishlistItems.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-gradient-to-br from-pink-500 to-rose-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-lg shadow-pink-500/50"
                  >
                    {wishlistItems.length}
                  </motion.span>
                )}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAccountClick}
                className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                aria-label={isAuthenticated ? "Account" : "Login"}
              >
                <User size={18} className="text-white/90" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                onClick={onCartClick}
                aria-label="Shopping cart"
              >
                <ShoppingCart size={18} className="text-white/90" />
                {cartItemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-gradient-to-br from-pink-500 to-rose-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-lg shadow-pink-500/50"
                  >
                    {cartItemCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Menu Button */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={20} className="text-white" />
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Menu */}
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Search Modal */}
      <Search isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Load Cormorant Garamond Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&display=swap"
        rel="stylesheet"
      />
    </>
  );
}