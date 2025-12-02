import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CreditCard, Lock, MapPin, Truck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
}

interface CheckoutProps {
  cartItems: CartItem[];
  onOrderComplete: () => void;
}

export function Checkout({ cartItems, onOrderComplete }: CheckoutProps) {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  
  // Form states
  const [shippingInfo, setShippingInfo] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });

  const [savedAddresses, setSavedAddresses] = useState<any[]>([]);
  const [useSavedAddress, setUseSavedAddress] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
      return;
    }

    if (cartItems.length === 0) {
      navigate('/');
      return;
    }

    // Load saved addresses
    loadSavedAddresses();
  }, [isAuthenticated, cartItems.length, navigate]);

  const loadSavedAddresses = async () => {
    if (!user?.id) return;

    try {
      const { data } = await supabase
        .from('addresses')
        .select('*')
        .eq('user_id', user.id)
        .order('is_default', { ascending: false });

      if (data && data.length > 0) {
        setSavedAddresses(data);
        const defaultAddress = data.find(addr => addr.is_default);
        if (defaultAddress) {
          setSelectedAddressId(defaultAddress.id);
          setUseSavedAddress(true);
          setShippingInfo({
            firstName: defaultAddress.name.split(' ')[0] || '',
            lastName: defaultAddress.name.split(' ').slice(1).join(' ') || '',
            email: user.email || '',
            phone: user.phone || '',
            address: defaultAddress.street,
            city: defaultAddress.city,
            state: defaultAddress.state,
            zipCode: defaultAddress.zip_code,
            country: defaultAddress.country || 'United States'
          });
        }
      }
    } catch (error) {
      // Silently handle error
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('review');
  };

  const handlePlaceOrder = async () => {
    if (!user?.id) return;

    setLoading(true);
    try {
      // Create order in Supabase
      const orderData = {
        user_id: user.id,
        total: total,
        status: 'pending',
        shipping_address: shippingInfo,
        items: cartItems.map(item => ({
          product_id: item.id.split('-')[0],
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          size: item.size,
          color: item.color
        }))
      };

      const { error } = await supabase
        .from('orders')
        .insert([orderData]);

      if (error) throw error;

      // Save address if new
      if (!useSavedAddress && shippingInfo.address) {
        await supabase
          .from('addresses')
          .insert([{
            user_id: user.id,
            name: `${shippingInfo.firstName} ${shippingInfo.lastName}`,
            street: shippingInfo.address,
            city: shippingInfo.city,
            state: shippingInfo.state,
            zip_code: shippingInfo.zipCode,
            country: shippingInfo.country,
            is_default: savedAddresses.length === 0
          }]);
      }

      onOrderComplete();
      navigate('/account?order=success');
    } catch (error) {
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/20 to-black pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-pink-400 transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            <span>Continue Shopping</span>
          </Link>
          <h1 className="text-4xl lg:text-5xl text-white mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Checkout
          </h1>
          <p className="text-gray-400">Complete your order</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-8">
              {['shipping', 'payment', 'review'].map((s, index) => (
                <div key={s} className="flex items-center flex-1">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    step === s ? 'border-pink-400 bg-pink-400/20 text-pink-400' :
                    ['shipping', 'payment', 'review'].indexOf(step) > index ? 'border-pink-400 bg-pink-400 text-white' :
                    'border-white/20 text-gray-400'
                  }`}>
                    {index + 1}
                  </div>
                  {index < 2 && (
                    <div className={`flex-1 h-0.5 mx-2 ${
                      ['shipping', 'payment', 'review'].indexOf(step) > index ? 'bg-pink-400' : 'bg-white/20'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {/* Shipping Step */}
            {step === 'shipping' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="text-pink-400" size={24} />
                  <h2 className="text-2xl text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Shipping Information
                  </h2>
                </div>

                {savedAddresses.length > 0 && (
                  <div className="mb-6">
                    <label className="flex items-center gap-2 text-white mb-3">
                      <input
                        type="checkbox"
                        checked={useSavedAddress}
                        onChange={(e) => setUseSavedAddress(e.target.checked)}
                        className="rounded"
                      />
                      Use saved address
                    </label>
                    {useSavedAddress && (
                      <select
                        value={selectedAddressId || ''}
                        onChange={(e) => {
                          const addr = savedAddresses.find(a => a.id === e.target.value);
                          if (addr) {
                            setSelectedAddressId(addr.id);
                            setShippingInfo({
                              ...shippingInfo,
                              firstName: addr.name.split(' ')[0] || '',
                              lastName: addr.name.split(' ').slice(1).join(' ') || '',
                              address: addr.street,
                              city: addr.city,
                              state: addr.state,
                              zipCode: addr.zip_code,
                              country: addr.country || 'United States'
                            });
                          }
                        }}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white"
                      >
                        {savedAddresses.map(addr => (
                          <option key={addr.id} value={addr.id}>
                            {addr.name} - {addr.street}, {addr.city}, {addr.state} {addr.zip_code}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                )}

                <form onSubmit={handleShippingSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="First Name"
                      value={shippingInfo.firstName}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                      required
                      className="bg-white/5 border-white/20 text-white"
                    />
                    <Input
                      placeholder="Last Name"
                      value={shippingInfo.lastName}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                      required
                      className="bg-white/5 border-white/20 text-white"
                    />
                  </div>
                  <Input
                    type="email"
                    placeholder="Email"
                    value={shippingInfo.email}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                    required
                    className="bg-white/5 border-white/20 text-white"
                  />
                  <Input
                    type="tel"
                    placeholder="Phone"
                    value={shippingInfo.phone}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                    required
                    className="bg-white/5 border-white/20 text-white"
                  />
                  <Input
                    placeholder="Address"
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                    required
                    className="bg-white/5 border-white/20 text-white"
                  />
                  <div className="grid grid-cols-3 gap-4">
                    <Input
                      placeholder="City"
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                      required
                      className="bg-white/5 border-white/20 text-white"
                    />
                    <Input
                      placeholder="State"
                      value={shippingInfo.state}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                      required
                      className="bg-white/5 border-white/20 text-white"
                    />
                    <Input
                      placeholder="ZIP Code"
                      value={shippingInfo.zipCode}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
                      required
                      className="bg-white/5 border-white/20 text-white"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600"
                  >
                    Continue to Payment
                  </Button>
                </form>
              </motion.div>
            )}

            {/* Payment Step */}
            {step === 'payment' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="text-pink-400" size={24} />
                  <h2 className="text-2xl text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Payment Information
                  </h2>
                </div>

                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                  <Input
                    placeholder="Cardholder Name"
                    value={paymentInfo.cardName}
                    onChange={(e) => setPaymentInfo({ ...paymentInfo, cardName: e.target.value })}
                    required
                    className="bg-white/5 border-white/20 text-white"
                  />
                  <Input
                    placeholder="Card Number"
                    value={paymentInfo.cardNumber}
                    onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value.replace(/\s/g, '').slice(0, 16) })}
                    required
                    maxLength={16}
                    className="bg-white/5 border-white/20 text-white"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="MM/YY"
                      value={paymentInfo.expiryDate}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, expiryDate: e.target.value })}
                      required
                      className="bg-white/5 border-white/20 text-white"
                    />
                    <Input
                      placeholder="CVV"
                      value={paymentInfo.cvv}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value.slice(0, 3) })}
                      required
                      maxLength={3}
                      className="bg-white/5 border-white/20 text-white"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Lock size={16} />
                    <span>Your payment information is secure and encrypted</span>
                  </div>
                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep('shipping')}
                      className="flex-1 border-white/20 text-white hover:bg-white/10"
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600"
                    >
                      Review Order
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Review Step */}
            {step === 'review' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Truck className="text-pink-400" size={24} />
                  <h2 className="text-2xl text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Review Your Order
                  </h2>
                </div>

                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 bg-white/5 rounded-xl">
                      <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-lg" />
                      <div className="flex-1">
                        <h3 className="text-white font-semibold">{item.name}</h3>
                        <p className="text-sm text-gray-400">Size: {item.size} | Color: {item.color}</p>
                        <p className="text-sm text-gray-400">Quantity: {item.quantity}</p>
                        <p className="text-pink-400 font-semibold mt-2">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-4 mb-6">
                  <h3 className="text-white mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Shipping Address
                  </h3>
                  <p className="text-gray-300">
                    {shippingInfo.firstName} {shippingInfo.lastName}<br />
                    {shippingInfo.address}<br />
                    {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep('payment')}
                    className="flex-1 border-white/20 text-white hover:bg-white/10"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600"
                  >
                    {loading ? 'Placing Order...' : 'Place Order'}
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 sticky top-24">
              <h2 className="text-2xl text-white mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Order Summary
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-white">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax</span>
                  <span className="text-white">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-white/10 pt-4 flex justify-between">
                  <span className="text-white text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Total
                  </span>
                  <span className="text-pink-400 text-xl font-bold">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

