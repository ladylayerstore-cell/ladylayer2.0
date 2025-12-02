import { useState, useEffect } from 'react';
import { ChevronDown, SlidersHorizontal, X, Box } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Slider } from './ui/slider';
import { mockProducts } from '../data/mockProducts';

// Enhanced Product Interface for Bras
interface BraProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[]; // Multiple images for hover effect
  colors: { name: string; value: string }[];
  bandSizes: number[];
  cupSizes: string[];
  style: string; // push-up, tshirt, bralette, wireless, full-coverage, plunge, balconette
  isNew?: boolean;
  isBestseller?: boolean;
  has3DView?: boolean;
}

// Convert MockProduct to BraProduct format
function convertToBraProduct(product: any): BraProduct {
  // Extract band sizes and cup sizes from sizes array (e.g., "32A" -> band: 32, cup: "A")
  const bandSizes: number[] = [];
  const cupSizes: string[] = [];
  
  product.sizes?.forEach((size: string) => {
    const match = size.match(/^(\d+)([A-Z]+)$/);
    if (match) {
      const band = parseInt(match[1]);
      const cup = match[2];
      if (!bandSizes.includes(band)) bandSizes.push(band);
      if (!cupSizes.includes(cup)) cupSizes.push(cup);
    }
  });

  // Determine style from subcategory or features
  let style = 'push-up'; // default
  if (product.subcategory) {
    const subcat = product.subcategory.toLowerCase();
    if (subcat.includes('push-up') || subcat.includes('pushup')) style = 'push-up';
    else if (subcat.includes('tshirt') || subcat.includes('t-shirt')) style = 'tshirt';
    else if (subcat.includes('bralette')) style = 'bralette';
    else if (subcat.includes('wireless')) style = 'wireless';
    else if (subcat.includes('full') || subcat.includes('coverage')) style = 'full-coverage';
    else if (subcat.includes('plunge')) style = 'plunge';
    else if (subcat.includes('balconette')) style = 'balconette';
  }

  return {
    id: product.id,
    name: product.name,
    price: product.price,
    originalPrice: product.originalPrice,
    images: product.images || [],
    colors: product.colors || [],
    bandSizes: bandSizes.sort((a, b) => a - b),
    cupSizes: cupSizes.sort(),
    style: style,
    isNew: product.isNew,
    isBestseller: product.isBestseller,
  };
}

// Product Card Component
function BraProductCard({ product }: { product: BraProduct }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative"
      onMouseEnter={() => {
        setIsHovered(true);
        if (product.images.length > 1) {
          setCurrentImageIndex(1);
        }
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setCurrentImageIndex(0);
      }}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-2xl overflow-hidden mb-4 border border-white/10 backdrop-blur-sm">
          <img
            src={product.images[currentImageIndex]}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="600"%3E%3Crect fill="%23f3f4f6" width="400" height="600"/%3E%3Ctext fill="%239ca3af" font-family="Arial" font-size="16" x="200" y="300" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E';
            }}
          />

          {/* Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {discount > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-gradient-to-r from-pink-500 to-rose-600 text-white px-4 py-1.5 rounded-full shadow-lg shadow-pink-500/50 text-sm"
              >
                {discount}% OFF
              </motion.div>
            )}
            {product.isNew && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-1.5 rounded-full shadow-lg shadow-purple-500/50 text-sm"
              >
                NEW
              </motion.div>
            )}
            {product.isBestseller && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-1.5 rounded-full shadow-lg shadow-amber-500/50 text-sm"
              >
                BESTSELLER
              </motion.div>
            )}
          </div>

          {/* 3D View Indicator */}
          {product.has3DView && (
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md rounded-full p-2 border border-white/20">
              <Box size={16} className="text-pink-300" />
            </div>
          )}

          {/* Quick Shop Button - Shows on Hover */}
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-4 left-4 right-4"
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  // Quick shop logic
                }}
                className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white py-3 rounded-full hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
              >
                Quick Shop
              </button>
            </motion.div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-3">
          <h3 className="text-white group-hover:text-pink-300 transition-colors line-clamp-2">
            {product.name}
          </h3>

          {/* Color Swatches */}
          <div className="flex gap-2">
            {product.colors.map((color, idx) => (
              <div
                key={idx}
                className="w-6 h-6 rounded-full border-2 border-white/30 hover:border-pink-400 transition-all duration-300 hover:scale-110 shadow-md cursor-pointer"
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
          </div>

          {/* Available Sizes */}
          <p className="text-sm text-gray-400">
            Sizes: {product.bandSizes[0]}-{product.bandSizes[product.bandSizes.length - 1]} | {product.cupSizes[0]}-{product.cupSizes[product.cupSizes.length - 1]} Cup
          </p>

          {/* Price */}
          <div className="flex items-center gap-2">
            <p className="text-lg text-white">${product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-sm text-gray-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// Filter Sidebar Component
function FilterSidebar({ 
  filters, 
  setFilters, 
  priceRange, 
  setPriceRange 
}: { 
  filters: any; 
  setFilters: any; 
  priceRange: number[];
  setPriceRange: any;
}) {
  const bandSizes = [32, 34, 36, 38, 40, 42, 44];
  const cupSizes = ['A', 'B', 'C', 'D', 'DD', 'E', 'F', 'G'];
  const styles = [
    { label: 'Push-Up', value: 'push-up' },
    { label: 'T-Shirt', value: 'tshirt' },
    { label: 'Bralette', value: 'bralette' },
    { label: 'Wireless', value: 'wireless' },
    { label: 'Full Coverage', value: 'full-coverage' },
    { label: 'Plunge', value: 'plunge' },
    { label: 'Balconette', value: 'balconette' }
  ];
  const colors = [
    { name: 'Black', value: '#000000' },
    { name: 'White', value: '#FFFFFF' },
    { name: 'Red', value: '#DC2626' },
    { name: 'Pink', value: '#EC4899' },
    { name: 'Beige', value: '#D4A574' },
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Purple', value: '#9333EA' },
    { name: 'Emerald', value: '#10B981' }
  ];

  const toggleFilter = (category: string, value: any) => {
    setFilters((prev: any) => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter((v: any) => v !== value)
        : [...prev[category], value]
    }));
  };

  return (
    <div className="space-y-8">
      {/* Band Size Filter */}
      <div>
        <h3 className="text-white mb-4 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Band Size
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {bandSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleFilter('bandSizes', size)}
              className={`px-4 py-2 rounded-lg border transition-all duration-300 ${
                filters.bandSizes.includes(size)
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 border-pink-500 text-white'
                  : 'bg-white/5 border-white/20 text-gray-300 hover:border-pink-400/50 hover:bg-white/10'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Cup Size Filter */}
      <div>
        <h3 className="text-white mb-4 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Cup Size
        </h3>
        <div className="grid grid-cols-4 gap-2">
          {cupSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleFilter('cupSizes', size)}
              className={`px-4 py-2 rounded-lg border transition-all duration-300 ${
                filters.cupSizes.includes(size)
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 border-pink-500 text-white'
                  : 'bg-white/5 border-white/20 text-gray-300 hover:border-pink-400/50 hover:bg-white/10'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Style Filter */}
      <div>
        <h3 className="text-white mb-4 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Style
        </h3>
        <div className="space-y-2">
          {styles.map((style) => (
            <label key={style.value} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.styles.includes(style.value)}
                onChange={() => toggleFilter('styles', style.value)}
                className="rounded border-white/20 bg-white/5 text-pink-500 focus:ring-pink-500 focus:ring-offset-0"
              />
              <span className="text-gray-300 group-hover:text-white transition-colors">
                {style.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <h3 className="text-white mb-4 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Color
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => toggleFilter('colors', color.name)}
              className={`w-12 h-12 rounded-full border-2 transition-all duration-300 shadow-lg hover:scale-110 ${
                filters.colors.includes(color.name)
                  ? 'border-pink-400 ring-2 ring-pink-400 ring-offset-2 ring-offset-black'
                  : 'border-white/20 hover:border-pink-400'
              }`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <h3 className="text-white mb-4 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Price Range
        </h3>
        <div className="space-y-4">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={100}
            min={0}
            step={5}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-400">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => {
          setFilters({
            bandSizes: [],
            cupSizes: [],
            styles: [],
            colors: []
          });
          setPriceRange([0, 100]);
        }}
        className="w-full px-4 py-3 border border-white/20 rounded-xl text-gray-300 hover:border-pink-400/50 hover:bg-white/10 transition-all duration-300"
      >
        Clear All Filters
      </button>
    </div>
  );
}

export function BrasCategory() {
  const [sortBy, setSortBy] = useState<string>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [braProducts, setBraProducts] = useState<BraProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    bandSizes: [] as number[],
    cupSizes: [] as string[],
    styles: [] as string[],
    colors: [] as string[]
  });
  const [priceRange, setPriceRange] = useState([0, 200]);

  // Load products from mock data (development)
  // Images are loaded from public/products/ folder
  useEffect(() => {
    setLoading(true);
    try {
      // Filter mock products for Bras category
      const brasProducts = mockProducts.filter(p => p.category === 'Bras');
      const convertedProducts = brasProducts.map(convertToBraProduct);
      setBraProducts(convertedProducts);
      
      // Update price range based on actual products
      if (convertedProducts.length > 0) {
        const prices = convertedProducts.map(p => p.price);
        const maxPrice = Math.max(...prices);
        setPriceRange([0, Math.ceil(maxPrice / 10) * 10]); // Round up to nearest 10
      }
    } catch (error) {
      // Silently handle error - products will remain empty
    } finally {
      setLoading(false);
    }
  }, []);

  // Apply Filters
  const filteredProducts = braProducts.filter((product) => {
    // Band size filter
    if (filters.bandSizes.length > 0) {
      const hasMatchingBand = filters.bandSizes.some(size => product.bandSizes.includes(size));
      if (!hasMatchingBand) return false;
    }

    // Cup size filter
    if (filters.cupSizes.length > 0) {
      const hasMatchingCup = filters.cupSizes.some(size => product.cupSizes.includes(size));
      if (!hasMatchingCup) return false;
    }

    // Style filter
    if (filters.styles.length > 0 && !filters.styles.includes(product.style)) {
      return false;
    }

    // Color filter
    if (filters.colors.length > 0) {
      const hasMatchingColor = product.colors.some(color => filters.colors.includes(color.name));
      if (!hasMatchingColor) return false;
    }

    // Price range filter
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }

    return true;
  });

  // Apply Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      case 'bestsellers':
        return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
      default:
        return 0;
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center py-20">
          <div className="inline-block w-12 h-12 border-4 border-pink-500/30 border-t-pink-500 rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-400">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black pt-24">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-black via-purple-950/30 to-black py-16 px-4 border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.1),transparent_70%)]"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-6xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            The Perfect Fit: Bras for Every Body
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-300 max-w-2xl mx-auto tracking-wide"
          >
            Discover our collection of beautiful, supportive bras designed for comfort and confidence. Available in cup sizes A-G and sizes 32-44.
          </motion.p>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-32 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Filters
                </h2>
                <SlidersHorizontal size={20} className="text-pink-300" />
              </div>
              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
              />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Top Bar - Sort & Mobile Filters */}
            <div className="flex justify-between items-center mb-8">
              <p className="text-gray-400">
                Showing {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'}
              </p>

              <div className="flex gap-3">
                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white/5 border border-white/20 rounded-full px-6 py-2.5 pr-12 hover:border-pink-400/30 hover:bg-white/10 transition-all duration-300 cursor-pointer text-white backdrop-blur-sm"
                  >
                    <option value="featured" className="bg-gray-900">Featured</option>
                    <option value="newest" className="bg-gray-900">New Arrivals</option>
                    <option value="bestsellers" className="bg-gray-900">Bestsellers</option>
                    <option value="price-low" className="bg-gray-900">Price: Low to High</option>
                    <option value="price-high" className="bg-gray-900">Price: High to Low</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white" size={16} />
                </div>

                {/* Mobile Filters Button */}
                <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                  <SheetTrigger asChild>
                    <button className="lg:hidden flex items-center gap-2 px-6 py-2.5 border border-white/20 rounded-full hover:border-pink-400/30 hover:bg-white/10 transition-all duration-300 text-white backdrop-blur-sm">
                      <SlidersHorizontal size={16} />
                      Filters
                    </button>
                  </SheetTrigger>
                  <SheetContent side="left" className="bg-black/95 backdrop-blur-xl border-white/10 overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle className="text-white text-2xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Filters
                      </SheetTitle>
                    </SheetHeader>
                    <div className="mt-8">
                      <FilterSidebar
                        filters={filters}
                        setFilters={setFilters}
                        priceRange={priceRange}
                        setPriceRange={setPriceRange}
                      />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            {/* Products Grid */}
            {braProducts.length === 0 ? (
              <div className="text-center py-20">
                <Box size={64} className="text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg mb-2">No products found</p>
                <p className="text-gray-500 text-sm mb-4">
                  {loading ? 'Loading products...' : 'Make sure you have added products to Supabase.'}
                </p>
                {!loading && (
                  <div className="text-left max-w-md mx-auto bg-white/5 p-4 rounded-lg border border-white/10">
                    <p className="text-gray-300 text-sm mb-2 font-semibold">To add products:</p>
                    <ol className="text-gray-400 text-xs space-y-1 list-decimal list-inside">
                      <li>Go to Supabase Dashboard → SQL Editor</li>
                      <li>Open the file <code className="text-pink-300">add_midnight_lace_product.sql</code></li>
                      <li>Copy and run the SQL statement</li>
                      <li>Refresh this page</li>
                    </ol>
                  </div>
                )}
              </div>
            ) : sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {sortedProducts.map((product) => (
                  <BraProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg mb-4">No products match your filters</p>
                <button
                  onClick={() => {
                    setFilters({
                      bandSizes: [],
                      cupSizes: [],
                      styles: [],
                      colors: []
                    });
                    setPriceRange([0, 100]);
                  }}
                  className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full hover:scale-105 transition-all duration-300"
                >
                  Clear Filters
                </button>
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