import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';

export function Hero3D() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  // Hero images array
  const heroImages = ['/hero1.jpg'];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Auto-transition between images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay - Auto Transition */}
      <div className="absolute inset-0">
        {heroImages.map((src, index) => (
          <motion.img
            key={src}
            src={src}
            alt={`Hero background ${index + 1}`}
            className="w-full h-full object-cover absolute inset-0"
            style={{ objectPosition: index === 0 ? 'center 25%' : 'center' }}
            initial={{ opacity: index === 0 ? 0.55 : 0 }}
            animate={{ 
              opacity: currentImageIndex === index ? 0.55 : 0 
            }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-purple-950/30 to-black/70"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.1),transparent_70%)]"></div>
      </div>

      {/* 3D Canvas Background - REMOVED */}

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-24"
      >
        {/* Main Title with 3D Effect */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
        >
          <h1
            className="text-7xl sm:text-8xl lg:text-9xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300"
            style={{
              fontFamily: "'Tangerine', cursive",
              textShadow: '0 0 60px rgba(236, 72, 153, 0.8), 0 0 100px rgba(168, 85, 247, 0.6)',
              filter: 'drop-shadow(0 4px 20px rgba(236, 72, 153, 0.5))'
            }}
          >
            LadyLayer
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl sm:text-2xl lg:text-3xl mb-4 text-white tracking-[0.3em] uppercase"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Luxury Lingerie for Every Body
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-lg text-pink-100/80 mb-12 max-w-2xl mx-auto tracking-wide"
        >
          Exquisite designs • Size Inclusive XS-3XL • Cup Sizes A-G
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <Link
            to="/sets"
            className="group relative px-10 py-5 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 rounded-full text-white text-lg overflow-hidden transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-pink-500/60"
          >
            <span className="relative z-10 tracking-wide">Explore Collection</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-rose-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-0 blur-xl bg-gradient-to-r from-pink-500 to-purple-600 opacity-0 group-hover:opacity-70 transition-opacity duration-500"></div>
          </Link>
          
          <Link
            to="/bras"
            className="group relative px-10 py-5 bg-black/40 backdrop-blur-md border-2 border-white/30 rounded-full text-white text-lg hover:bg-white/10 hover:border-pink-300/50 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-500 hover:scale-110"
          >
            <span className="relative z-10 tracking-wide">Shop Bras</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>
          </Link>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 border-2 border-pink-300/60 rounded-full flex items-start justify-center p-2 backdrop-blur-sm bg-white/5"
          >
            <motion.div 
              className="w-1.5 h-2.5 bg-gradient-to-b from-pink-400 to-purple-400 rounded-full"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            ></motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

      {/* Load Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Tangerine:wght@400;700&family=Cormorant+Garamond:wght@300;400;600;700&display=swap"
        rel="stylesheet"
      />
    </div>
  );
}