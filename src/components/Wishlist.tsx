import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, ShoppingBag } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { mockProducts } from '../data/mockProducts';
import { useNavigate } from 'react-router-dom';

export function Wishlist() {
  const { user, isAuthenticated, wishlistItems, removeFromWishlist } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/wishlist');
      return;
    }

    // Get products from wishlist
    const wishlistProducts = mockProducts.filter(product =>
      wishlistItems.includes(product.id)
    );
    setProducts(wishlistProducts);
  }, [wishlistItems, isAuthenticated, navigate]);

  const handleRemove = async (productId: string) => {
    await removeFromWishlist(productId);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/20 to-black pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl text-white mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            My Wishlist
          </h1>
          <p className="text-gray-400">
            {products.length === 0
              ? 'Your wishlist is empty'
              : `${products.length} ${products.length === 1 ? 'item' : 'items'} saved`
            }
          </p>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center mb-6 border border-white/10">
              <Heart size={48} className="text-pink-300" />
            </div>
            <h2 className="text-2xl text-white mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Your wishlist is empty
            </h2>
            <p className="text-gray-400 mb-8 max-w-md">
              Start adding items you love! Click the heart icon on any product to save it here.
            </p>
            <Link
              to="/bras"
              className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white px-8 py-3 rounded-full hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group relative"
              >
                <Link to={`/product/${product.id}`} className="block">
                  {/* Image Container */}
                  <div className="relative mb-4">
                    <div className="bg-white rounded-2xl p-4 shadow-xl shadow-black/20 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-black/30">
                      <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                        <img
                          src={product.images?.[0] || product.image || ''}
                          alt={product.name}
                          className="w-full h-full object-contain transition-all duration-700 group-hover:scale-105"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="600"%3E%3Crect fill="%23f3f4f6" width="400" height="600"/%3E%3C/svg%3E';
                          }}
                        />
                      </div>
                    </div>

                    {/* Remove from Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleRemove(product.id);
                      }}
                      className="absolute top-6 right-6 z-10 p-2 bg-black/50 backdrop-blur-md rounded-full shadow-lg hover:bg-black/70 transition-all duration-300 border border-white/20"
                      aria-label="Remove from wishlist"
                    >
                      <Heart size={18} className="fill-pink-500 text-pink-500" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-2">
                    <p className="text-sm text-pink-300/80 uppercase tracking-wider">{product.category}</p>
                    <h3 className="text-white group-hover:text-pink-300 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <p className="text-xl text-pink-400 font-bold">${product.price.toFixed(2)}</p>
                      {product.originalPrice && (
                        <p className="text-sm text-gray-500 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

