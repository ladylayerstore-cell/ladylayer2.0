import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Heart, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to an API
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };
  return (
    <footer className="relative bg-gradient-to-b from-black via-purple-950/20 to-black border-t border-white/10">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.1),transparent_50%)] pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 via-purple-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/30">
                <span className="text-white text-xl font-serif italic">L</span>
              </div>
              <span className="text-2xl tracking-[0.2em] text-white font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                LadyLayer
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Luxury lingerie designed with passion for every body. Size inclusive, premium quality, and beautifully crafted.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Mail, href: 'mailto:contact@ladylayer.com', label: 'Email' }
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="group w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gradient-to-br hover:from-pink-500 hover:to-purple-600 hover:border-transparent transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/50"
                  aria-label={label}
                >
                  <Icon size={18} className="text-white/90 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white mb-6 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Shop</h4>
            <ul className="space-y-3">
              {[
                { name: 'Bras', path: '/bras' },
                { name: 'Lingerie', path: '/lingerie' },
                { name: 'Panties', path: '/panties' },
                { name: 'Sleep & Lounge', path: '/sleep-lounge' },
                { name: 'Sets', path: '/sets' }
              ].map(({ name, path }) => (
                <li key={path}>
                  <Link 
                    to={path} 
                    className="text-gray-300 hover:text-pink-400 transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-white mb-6 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Customer Care</h4>
            <ul className="space-y-3">
              {[
                { name: 'Contact Us', path: '/contact' },
                { name: 'Shipping Info', path: '/shipping' },
                { name: 'Returns & Exchanges', path: '/returns' },
                { name: 'Size Guide', path: '/size-guide' },
                { name: 'FAQ', path: '/faq' }
              ].map(({ name, path }) => (
                <li key={path}>
                  <Link 
                    to={path} 
                    className="text-gray-300 hover:text-pink-400 transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white mb-6 tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Stay Connected</h4>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Exclusive offers, style tips, and early access to new collections.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-5 py-3 bg-white/5 border border-white/20 rounded-full focus:outline-none focus:border-pink-400 focus:bg-white/10 text-white placeholder-gray-400 transition-all duration-300 backdrop-blur-sm"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white px-6 py-3 rounded-full hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              &copy; 2025 LadyLayer. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-400">
              <Link to="/privacy" className="hover:text-pink-400 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-pink-400 transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 text-pink-300/80">
            <Heart size={16} className="fill-current" />
            <p className="text-center">
              Celebrating every body with premium lingerie • A-G Cups • XS-3XL
            </p>
            <Heart size={16} className="fill-current" />
          </div>
        </div>
      </div>

      {/* Load Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&display=swap"
        rel="stylesheet"
      />
    </footer>
  );
}