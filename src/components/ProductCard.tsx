import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  colors?: string[];
  sizes?: string[];
  category: string;
}

export function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  colors = [],
  sizes = [],
  category
}: ProductCardProps) {
  const { isInWishlist, addToWishlist, removeFromWishlist, isAuthenticated } = useAuth();
  const [isFavorite, setIsFavorite] = useState(isInWishlist(id));
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setIsFavorite(isInWishlist(id));
  }, [id, isInWishlist]);

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add items to your wishlist');
      return;
    }

    if (isFavorite) {
      await removeFromWishlist(id);
    } else {
      await addToWishlist(id);
    }
    setIsFavorite(!isFavorite);
  };

  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${id}`} className="block">
        {/* Image Container - White Card Style */}
        <div className="relative mb-4">
          {/* White Card Container */}
          <div className="bg-white rounded-2xl p-4 shadow-xl shadow-black/20 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-black/30">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
              <img
                src={image}
                alt={name}
                className="w-full h-full object-contain transition-all duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="600"%3E%3Crect fill="%23f3f4f6" width="400" height="600"/%3E%3Ctext fill="%239ca3af" font-family="Arial" font-size="16" x="200" y="300" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E';
                }}
              />
            </div>
          </div>
          
          {/* Discount Badge */}
          {discount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-6 left-6 z-10 bg-gradient-to-r from-red-600 to-pink-600 text-white px-3 py-1.5 rounded-full shadow-lg text-xs font-semibold"
            >
              {discount}% OFF
            </motion.div>
          )}

          {/* Favorite Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleToggleFavorite}
            className="absolute top-6 right-6 z-10 p-2 bg-black/50 backdrop-blur-md rounded-full shadow-lg hover:bg-black/70 transition-all duration-300 border border-white/20"
            aria-label="Add to favorites"
          >
            <Heart
              size={18}
              className={isFavorite ? 'fill-pink-500 text-pink-500' : 'text-white'}
            />
          </motion.button>

          {/* Quick Add to Cart - Shows on Hover */}
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-6 left-6 right-6 z-10"
            >
              <Link
                to={`/product/${id}`}
                className="block w-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white py-2.5 rounded-full hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 text-sm font-semibold text-center"
              >
                Quick Add
              </Link>
            </motion.div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <p className="text-sm text-pink-300/80 uppercase tracking-wider">{category}</p>
          <h3 className="text-white group-hover:text-pink-300 transition-colors line-clamp-2">
            {name}
          </h3>

          {/* Colors */}
          {colors.length > 0 && (
            <div className="flex gap-2">
              {colors.map((color, idx) => (
                <div
                  key={idx}
                  className="w-6 h-6 rounded-full border-2 border-white/30 hover:border-pink-400 transition-all duration-300 hover:scale-110 shadow-md"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          )}

          {/* Sizes */}
          {sizes.length > 0 && (
            <p className="text-sm text-gray-400">
              Sizes: {sizes.join(', ')}
            </p>
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            <p className="text-xl text-pink-400 font-bold">${price.toFixed(2)}</p>
            {originalPrice && (
              <p className="text-sm text-gray-500 line-through">
                ${originalPrice.toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}