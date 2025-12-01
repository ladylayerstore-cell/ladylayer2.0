import { useState } from 'react';
import { ProductGrid } from './ProductGrid';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';

interface CategoryPageProps {
  title: string;
  description: string;
  products: any[];
  subcategories?: { name: string; value: string }[];
}

export function CategoryPage({ title, description, products, subcategories }: CategoryPageProps) {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = selectedSubcategory === 'all'
    ? products
    : products.filter(p => p.subcategory === selectedSubcategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return 0; // Would use date in real app
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black pt-24">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-black via-purple-950/30 to-black py-20 px-4 border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.1),transparent_70%)]"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {title}
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto tracking-wide">{description}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
          {/* Subcategory Filters */}
          {subcategories && subcategories.length > 0 && (
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedSubcategory('all')}
                className={`px-6 py-2.5 rounded-full transition-all duration-300 ${
                  selectedSubcategory === 'all'
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/30'
                    : 'bg-white/5 border border-white/20 text-white hover:bg-white/10 hover:border-pink-400/30 backdrop-blur-sm'
                }`}
              >
                All
              </button>
              {subcategories.map((sub) => (
                <button
                  key={sub.value}
                  onClick={() => setSelectedSubcategory(sub.value)}
                  className={`px-6 py-2.5 rounded-full transition-all duration-300 ${
                    selectedSubcategory === sub.value
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/30'
                      : 'bg-white/5 border border-white/20 text-white hover:bg-white/10 hover:border-pink-400/30 backdrop-blur-sm'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          )}

          {/* Sort & Filter */}
          <div className="flex gap-3">
            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white/5 border border-white/20 rounded-full px-6 py-2.5 pr-12 hover:border-pink-400/30 hover:bg-white/10 transition-all duration-300 cursor-pointer text-white backdrop-blur-sm"
              >
                <option value="featured" className="bg-gray-900">Featured</option>
                <option value="newest" className="bg-gray-900">Newest</option>
                <option value="price-low" className="bg-gray-900">Price: Low to High</option>
                <option value="price-high" className="bg-gray-900">Price: High to Low</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white" size={16} />
            </div>

            {/* Filters Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-6 py-2.5 border border-white/20 rounded-full hover:border-pink-400/30 hover:bg-white/10 transition-all duration-300 text-white backdrop-blur-sm"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 mb-10">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Size Filter */}
              <div>
                <h3 className="text-white mb-4 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Size</h3>
                <div className="space-y-2">
                  {['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'].map((size) => (
                    <label key={size} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="rounded border-white/20 bg-white/5 text-pink-500 focus:ring-pink-500 focus:ring-offset-0" />
                      <span className="text-gray-300 group-hover:text-white transition-colors">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Cup Size Filter */}
              <div>
                <h3 className="text-white mb-4 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Cup Size</h3>
                <div className="space-y-2">
                  {['A', 'B', 'C', 'D', 'DD', 'E', 'F', 'G'].map((cup) => (
                    <label key={cup} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="rounded border-white/20 bg-white/5 text-pink-500 focus:ring-pink-500 focus:ring-offset-0" />
                      <span className="text-gray-300 group-hover:text-white transition-colors">{cup}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h3 className="text-white mb-4 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Color</h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: 'Black', value: '#000000' },
                    { name: 'White', value: '#FFFFFF' },
                    { name: 'Red', value: '#DC2626' },
                    { name: 'Pink', value: '#EC4899' },
                    { name: 'Blue', value: '#3B82F6' },
                    { name: 'Purple', value: '#9333EA' }
                  ].map((color) => (
                    <button
                      key={color.name}
                      className="w-10 h-10 rounded-full border-2 border-white/20 hover:border-pink-400 hover:scale-110 transition-all duration-300 shadow-lg"
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="text-white mb-4 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Price Range</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Under $30', value: '0-30' },
                    { label: '$30 - $50', value: '30-50' },
                    { label: '$50 - $75', value: '50-75' },
                    { label: '$75+', value: '75-999' }
                  ].map((range) => (
                    <label key={range.value} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="rounded border-white/20 bg-white/5 text-pink-500 focus:ring-pink-500 focus:ring-offset-0" />
                      <span className="text-gray-300 group-hover:text-white transition-colors">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Count */}
        <p className="text-gray-400 mb-8">
          Showing {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'}
        </p>

        {/* Products */}
        <ProductGrid products={sortedProducts} />
      </div>

      {/* Load Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&display=swap"
        rel="stylesheet"
      />
    </div>
  );
}