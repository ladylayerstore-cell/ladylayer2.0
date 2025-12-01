import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';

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
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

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
        {/* Image Container */}
        <div className="relative aspect-[3/4] bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-2xl overflow-hidden mb-4 border border-white/10 backdrop-blur-sm">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
          />
          
          {/* Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Discount Badge */}
          {discount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-4 left-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white px-4 py-1.5 rounded-full shadow-lg shadow-pink-500/50"
            >
              {discount}% OFF
            </motion.div>
          )}

          {/* Favorite Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.preventDefault();
              setIsFavorite(!isFavorite);
            }}
            className="absolute top-4 right-4 p-2.5 bg-black/50 backdrop-blur-md rounded-full shadow-lg hover:bg-black/70 transition-all duration-300 border border-white/20"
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
              className="absolute bottom-4 left-4 right-4"
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  // Add to cart logic
                }}
                className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white py-3 rounded-full hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
              >
                Quick Add
              </button>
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
            <p className="text-lg text-white">${price.toFixed(2)}</p>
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