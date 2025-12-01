import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero3D } from './components/Hero3D';
import { CategoryPage } from './components/CategoryPage';
import { BrasCategory } from './components/BrasCategory';
import { Cart } from './components/Cart';
import { Footer } from './components/Footer';

// Placeholder product data – will be replaced with real products later
const mockProducts: any[] = [];

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);

  useEffect(() => {
    document.title = 'LadyLayer - Luxury Lingerie for Every Body';
  }, []);

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const HomePage = () => (
    <div>
      <Hero3D />
    </div>
  );

  return (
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
                products={mockProducts.filter(p => p.category === 'Lingerie')}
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
                products={mockProducts}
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
                products={mockProducts.filter(p => p.category === 'Sleep & Lounge')}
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
                products={mockProducts.filter(p => p.category === 'Sets')}
              />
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
  );
}

export default App;