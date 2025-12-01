import { useState, useRef, useEffect } from 'react';
import { Heart, Minus, Plus, Package, Truck, RotateCcw, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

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
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // 3D Rotation Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = selectedColor.image;

    img.onload = () => {
      canvas.width = 400;
      canvas.height = 600;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      
      // Apply rotation transform
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(1 + Math.abs(Math.sin((rotation * Math.PI) / 180)) * 0.2, 1);
      
      ctx.drawImage(img, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
      ctx.restore();
    };
  }, [rotation, selectedColor.image]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - startX;
    setRotation((prev) => prev + delta * 0.5);
    setStartX(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    if (onAddToCart) {
      onAddToCart(product, selectedSize, selectedColor.name, quantity);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-28 bg-white min-h-screen">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
        <Link to="/" className="hover:text-pink-600">Home</Link>
        <span>/</span>
        <Link to={`/${product.category.toLowerCase()}`} className="hover:text-pink-600">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* 3D Product Viewer */}
        <div className="space-y-4">
          <div className="relative bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl overflow-hidden">
            <div className="absolute top-4 left-4 z-10 bg-white px-4 py-2 rounded-full shadow-md">
              <p className="text-sm">Drag to rotate 360°</p>
            </div>
            
            {discount > 0 && (
              <div className="absolute top-4 right-4 z-10 bg-red-600 text-white px-4 py-2 rounded-full">
                <p className="text-sm">{discount}% OFF</p>
              </div>
            )}

            <canvas
              ref={canvasRef}
              className="w-full h-auto cursor-grab active:cursor-grabbing"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            />
          </div>

          {/* Thumbnail Gallery */}
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((image, idx) => (
              <button
                key={idx}
                className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200 hover:border-pink-600 transition-colors"
              >
                <img src={image} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">{product.category}</p>
            <h1 className="text-3xl lg:text-4xl mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-4">
              <p className="text-3xl">${product.price.toFixed(2)}</p>
              {product.originalPrice && (
                <p className="text-xl text-gray-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </p>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* Color Selection */}
          <div>
            <p className="mb-3">Color: <span>{selectedColor.name}</span></p>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-12 h-12 rounded-full border-2 transition-all ${
                    selectedColor.name === color.name
                      ? 'border-pink-600 scale-110'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: color.value }}
                  aria-label={color.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <p className="mb-3">Size: {selectedSize || 'Select a size'}</p>
            <div className="grid grid-cols-4 gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 px-4 border-2 rounded-md transition-all ${
                    selectedSize === size
                      ? 'border-pink-600 bg-pink-50 text-pink-600'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <Link to="/size-guide" className="text-sm text-pink-600 hover:underline mt-2 inline-block">
              Size Guide
            </Link>
          </div>

          {/* Quantity */}
          <div>
            <p className="mb-3">Quantity</p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus size={20} />
              </button>
              <span className="text-xl w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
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
              className="w-full bg-black text-white py-4 rounded-md hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg"
            >
              Add to Cart
            </button>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="w-full border-2 border-gray-300 py-4 rounded-md hover:border-pink-600 hover:text-pink-600 transition-all flex items-center justify-center gap-2"
            >
              <Heart size={20} className={isFavorite ? 'fill-pink-600 text-pink-600' : ''} />
              {isFavorite ? 'Added to Favorites' : 'Add to Favorites'}
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
            <div className="flex items-start gap-3">
              <Truck className="text-pink-600 flex-shrink-0" size={24} />
              <div>
                <p className="text-sm">Free Shipping</p>
                <p className="text-xs text-gray-500">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="text-pink-600 flex-shrink-0" size={24} />
              <div>
                <p className="text-sm">Easy Returns</p>
                <p className="text-xs text-gray-500">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="text-pink-600 flex-shrink-0" size={24} />
              <div>
                <p className="text-sm">Secure Payment</p>
                <p className="text-xs text-gray-500">100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Package className="text-pink-600 flex-shrink-0" size={24} />
              <div>
                <p className="text-sm">Premium Quality</p>
                <p className="text-xs text-gray-500">Luxury materials</p>
              </div>
            </div>
          </div>

          {/* Product Features */}
          {product.features.length > 0 && (
            <div className="pt-6 border-t border-gray-200">
              <h3 className="mb-4">Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-pink-600 mt-1">•</span>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
