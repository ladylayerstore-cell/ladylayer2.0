import { useState, useEffect } from 'react';
import { Heart, Minus, Plus, Package, Truck, RotateCcw, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface ProductDetailProps {
  product: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    description: string;
    images: string[];
    colors: { name: string; value: string; image: string }[];
    sizes: string[];
    category: string;
    features: string[];
  };
  onAddToCart?: (product: any, size: string, color: string, quantity: number) => void;
}

export function ProductDetail({ product, onAddToCart }: ProductDetailProps) {
  const { isInWishlist, addToWishlist, removeFromWishlist, isAuthenticated } = useAuth();
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || { name: 'Default', value: '#000000', image: '' });
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(isInWishlist(product.id));

  useEffect(() => {
    setIsFavorite(isInWishlist(product.id));
  }, [product.id, isInWishlist]);

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      alert('Please login to add items to your wishlist');
      return;
    }

    if (isFavorite) {
      await removeFromWishlist(product.id);
    } else {
      await addToWishlist(product.id);
    }
    setIsFavorite(!isFavorite);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Get current image based on selected color
  const currentImage = selectedColor?.image || product.images?.[0] || '';

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      alert('Please select a size');
      return;
    }
    if (onAddToCart) {
      onAddToCart(product, selectedSize || 'One Size', selectedColor?.name || 'Default', quantity);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/20 to-black">
      {/* Header Section - Matching Footer Vibe */}
      <div className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.1),transparent_50%)] pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-6 pt-28">
          {/* Breadcrumb - Premium Styling */}
          <nav className="flex items-center gap-2 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            <Link to="/" className="text-gray-300 hover:text-pink-400 transition-colors duration-300">Home</Link>
            <span className="text-gray-500">/</span>
            <Link to={`/${product.category.toLowerCase()}`} className="text-gray-300 hover:text-pink-400 transition-colors duration-300">
              {product.category}
            </Link>
            <span className="text-gray-500">/</span>
            <span className="text-white">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="space-y-4">
          {/* Main Product Image - White Card Container */}
          <div className="relative">
            {discount > 0 && (
              <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-red-600 to-pink-600 text-white px-4 py-2 rounded-full shadow-lg">
                <p className="text-sm font-semibold">{discount}% OFF</p>
              </div>
            )}

            {/* White Card Container with Shadow */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl shadow-black/20">
              <div className="relative aspect-[3/4] flex items-center justify-center">
                <img
                  src={currentImage}
                  alt={product.name}
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                  style={{ maxHeight: '700px' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="600"%3E%3Crect fill="%23f3f4f6" width="400" height="600"/%3E%3Ctext fill="%239ca3af" font-family="Arial" font-size="16" x="200" y="300" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E';
                  }}
                />
              </div>
            </div>
          </div>

          {/* Color Thumbnail Gallery - Primary color selector */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <p className="text-sm text-gray-400 mb-3">
                Color: <span className="text-pink-400 font-semibold">{selectedColor?.name || 'Default'}</span>
              </p>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColor(color)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedColor?.name === color.name
                        ? 'border-pink-400 scale-105 shadow-lg shadow-pink-500/50'
                        : 'border-white/20 hover:border-pink-400/50'
                    }`}
                  >
                    <img 
                      src={color.image || product.images[idx] || product.images[0]} 
                      alt={color.name} 
                      className="w-full h-full object-cover" 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23f3f4f6" width="200" height="200"/%3E%3C/svg%3E';
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <p className="text-sm text-pink-400 uppercase tracking-wide mb-2">{product.category}</p>
            <h1 className="text-3xl lg:text-4xl mb-4 text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-4">
              <p className="text-4xl lg:text-5xl text-pink-400 font-bold">${product.price.toFixed(2)}</p>
              {product.originalPrice && (
                <p className="text-xl text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </p>
              )}
            </div>

            <p className="text-gray-300 leading-relaxed">{product.description}</p>
          </div>

          {/* Size Selection - Compact Grid (Chip Style) */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <label className="block mb-3 text-gray-300">
                Size: <span className="text-pink-400 font-semibold">{selectedSize || 'Select a size'}</span>
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-2 text-sm border rounded-lg transition-all font-medium ${
                      selectedSize === size
                        ? 'border-pink-400 bg-pink-500/20 text-pink-300 shadow-md shadow-pink-500/30'
                        : 'border-white/20 bg-white/5 text-white hover:border-pink-400/50 hover:bg-white/10'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <Link to="/size-guide" className="text-sm text-pink-400 hover:text-pink-300 hover:underline mt-3 inline-block transition-colors duration-300">
                Size Guide
              </Link>
            </div>
          )}

          {/* Quantity */}
          <div>
            <p className="mb-3 text-gray-300">Quantity</p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 border border-white/20 bg-white/5 rounded-md hover:bg-white/10 hover:border-pink-400/50 text-white transition-all"
                aria-label="Decrease quantity"
              >
                <Minus size={20} />
              </button>
              <span className="text-xl w-12 text-center text-white font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 border border-white/20 bg-white/5 rounded-md hover:bg-white/10 hover:border-pink-400/50 text-white transition-all"
                aria-label="Increase quantity"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleAddToCart}
              className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white py-4 rounded-xl hover:shadow-2xl hover:shadow-pink-500/50 transition-all transform hover:scale-105 font-semibold text-lg"
            >
              Add to Cart
            </button>
            <button
              onClick={handleToggleFavorite}
              className="w-full border-2 border-white/20 bg-white/5 py-4 rounded-xl hover:border-pink-400/50 hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-white"
            >
              <Heart 
                size={20} 
                className={isFavorite ? 'fill-pink-400 text-pink-400' : 'text-gray-300'} 
              />
              <span className={isFavorite ? 'text-pink-400' : ''}>
                {isFavorite ? 'Added to Favorites' : 'Add to Favorites'}
              </span>
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
            <div className="flex items-start gap-3">
              <Truck className="text-pink-400 flex-shrink-0" size={24} />
              <div>
                <p className="text-sm text-white">Free Shipping</p>
                <p className="text-xs text-gray-400">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="text-pink-400 flex-shrink-0" size={24} />
              <div>
                <p className="text-sm text-white">Easy Returns</p>
                <p className="text-xs text-gray-400">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="text-pink-400 flex-shrink-0" size={24} />
              <div>
                <p className="text-sm text-white">Secure Payment</p>
                <p className="text-xs text-gray-400">100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Package className="text-pink-400 flex-shrink-0" size={24} />
              <div>
                <p className="text-sm text-white">Premium Quality</p>
                <p className="text-xs text-gray-400">Luxury materials</p>
              </div>
            </div>
          </div>

          {/* Product Features */}
          {product.features.length > 0 && (
            <div className="pt-6 border-t border-white/10">
              <h3 className="mb-4 text-white text-xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">•</span>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        </div>
      </div>

      {/* Load Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&display=swap"
        rel="stylesheet"
      />
    </div>
  );
}
