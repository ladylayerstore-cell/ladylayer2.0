import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Hero3D } from './components/Hero3D';
import { CategoryPage } from './components/CategoryPage';
import { BrasCategory } from './components/BrasCategory';
import { Cart } from './components/Cart';
import { Footer } from './components/Footer';
import { ProductDetail } from './components/ProductDetail';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { Account } from './components/Account';
import { ForgotPassword } from './components/ForgotPassword';
import { ResetPassword } from './components/ResetPassword';
import { Contact } from './components/Contact';
import { FAQ } from './components/FAQ';
import { SizeGuide } from './components/SizeGuide';
import { Checkout } from './components/Checkout';
import { Wishlist } from './components/Wishlist';

import { mockProducts } from './data/mockProducts';

// Product Detail Page Component
function ProductDetailPage({ onAddToCart }: { onAddToCart?: (product: any, size: string, color: string, quantity: number) => void }) {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      // Find product in mock data (images from public/products/)
      const foundProduct = mockProducts.find(p => p.id === id);
      
      if (foundProduct) {
        // Transform to ProductDetail format
        setProduct({
          id: foundProduct.id,
          name: foundProduct.name,
          price: foundProduct.price,
          originalPrice: foundProduct.originalPrice,
          description: foundProduct.description,
          images: foundProduct.images,
          colors: foundProduct.colors.map((c: any) => ({
            name: c.name,
            value: c.value,
            image: c.image || foundProduct.images[0] || ''
          })),
          sizes: foundProduct.sizes,
          category: foundProduct.category,
          features: foundProduct.features
        });
      } else {
        // Fallback placeholder
        setProduct({
          id: id || '1',
          name: 'Product Not Found',
          price: 0,
          description: 'This product could not be found.',
          images: [],
          colors: [{ name: 'Default', value: '#000000', image: '' }],
          sizes: [],
          category: 'Unknown',
          features: []
        });
      }
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black pt-24 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return product ? <ProductDetail product={product} onAddToCart={onAddToCart} /> : null;
}

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    document.title = 'LadyLayer - Luxury Lingerie for Every Body';
    
    // Use mock products for development (images from public/products/)
    // Supabase is only used for: orders, user profiles, wishlist, addresses
    setProducts(mockProducts);
  }, []);

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleAddToCart = (product: any, size: string, color: string, quantity: number) => {
    const cartItem = {
      id: `${product.id}-${size}-${color}`,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || product.image || '',
      color: color,
      size: size,
      quantity: quantity
    };

    // Check if item already exists in cart
    const existingItemIndex = cartItems.findIndex(
      item => item.id === cartItem.id
    );

    if (existingItemIndex >= 0) {
      // Update quantity if item exists
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += quantity;
      setCartItems(updatedItems);
    } else {
      // Add new item
      setCartItems([...cartItems, cartItem]);
    }

    setCartOpen(true);
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    setCartOpen(false);
  };

  const HomePage = () => (
    <div>
      <Hero3D />
    </div>
  );

  return (
    <AuthProvider>
    <Router>
      <div className="min-h-screen flex flex-col bg-black">
        <Header cartItemCount={cartItems.length} onCartClick={() => setCartOpen(true)} />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/bras" element={
              <BrasCategory />
            } />
            
              <Route path="/lingerie" element={
                <CategoryPage
                  title="Lingerie"
                  description="Luxurious lingerie pieces that make you feel extraordinary. From bodysuits to teddies, find your perfect piece."
                  products={products.filter(p => p.category === 'Lingerie')}
                  subcategories={[
                    { name: 'Bodysuits', value: 'bodysuits' },
                    { name: 'Teddies', value: 'teddies' },
                    { name: 'Corsets', value: 'corsets' }
                  ]}
                />
              } />
              
              <Route path="/panties" element={
                <CategoryPage
                  title="Panties"
                  description="Comfortable, beautiful panties in every style you love. From thongs to high-waist, we've got you covered."
                  products={products.filter(p => p.category === 'Panties')}
                  subcategories={[
                    { name: 'Thongs', value: 'thongs' },
                    { name: 'Bikini', value: 'bikini' },
                    { name: 'Cheeky', value: 'cheeky' },
                    { name: 'High-Waist', value: 'high-waist' }
                  ]}
                />
              } />
              
              <Route path="/sleep-lounge" element={
                <CategoryPage
                  title="Sleep & Lounge"
                  description="Unwind in style with our luxurious sleepwear collection. Silk robes, night dresses, and cozy pajamas."
                  products={products.filter(p => p.category === 'Sleep & Lounge')}
                  subcategories={[
                    { name: 'Night Dresses', value: 'night-dresses' },
                    { name: 'Robes', value: 'robes' },
                    { name: 'Pajamas', value: 'pajamas' }
                  ]}
                />
              } />
              
              <Route path="/sets" element={
                <CategoryPage
                  title="Lingerie Sets"
                  description="Complete your look with our perfectly matched lingerie sets. The ultimate in coordinated luxury."
                  products={products.filter(p => p.category === 'Sets')}
                />
              } />
              
              <Route path="/product/:id" element={
                <ProductDetailPage onAddToCart={handleAddToCart} />
              } />

              {/* Authentication Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/account" element={<Account />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Footer Pages */}
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/size-guide" element={<SizeGuide />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/checkout" element={
                <Checkout cartItems={cartItems} onOrderComplete={handleOrderComplete} />
              } />
              <Route path="/shipping" element={
                <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black pt-24 pb-12 px-4">
                  <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Shipping Information
                    </h1>
                    <p className="text-gray-400">Shipping info page coming soon...</p>
                  </div>
                </div>
              } />
              <Route path="/returns" element={
                <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black pt-24 pb-12 px-4">
                  <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Returns & Exchanges
                    </h1>
                    <p className="text-gray-400">Returns page coming soon...</p>
                  </div>
                </div>
              } />
          </Routes>
        </main>

        <Footer />
        
        <Cart
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;