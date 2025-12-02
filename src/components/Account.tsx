import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Package, Heart, LogOut, Edit2, Plus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Account() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || '');
  const [editedPhone, setEditedPhone] = useState(user?.phone || '');

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSaveProfile = () => {
    updateUser({
      name: editedName,
      phone: editedPhone
    });
    setIsEditing(false);
  };

  // Get orders from user data (loaded from Supabase)
  const orders = user.orders || [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl lg:text-5xl mb-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            My Account
          </h1>
          <p className="text-gray-400">Manage your profile, orders, and preferences</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Profile Information
                </h2>
                {!isEditing ? (
                  <Button
                    onClick={() => setIsEditing(true)}
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    <Edit2 size={16} className="mr-2" />
                    Edit
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        setIsEditing(false);
                        setEditedName(user.name);
                        setEditedPhone(user.phone || '');
                      }}
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSaveProfile}
                      className="bg-gradient-to-r from-pink-500 to-purple-600 text-white"
                    >
                      Save
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">Full Name</label>
                  {isEditing ? (
                    <Input
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      className="bg-white/5 border-white/20 text-white"
                    />
                  ) : (
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                      <User size={20} className="text-pink-300" />
                      <span className="text-white">{user.name}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">Email</label>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                    <Mail size={20} className="text-pink-300" />
                    <span className="text-white">{user.email}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">Phone</label>
                  {isEditing ? (
                    <Input
                      value={editedPhone}
                      onChange={(e) => setEditedPhone(e.target.value)}
                      placeholder="Your phone number"
                      className="bg-white/5 border-white/20 text-white"
                    />
                  ) : (
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                      <Phone size={20} className="text-pink-300" />
                      <span className="text-white">{user.phone || 'Not provided'}</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Order History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Order History
                </h2>
                <Package size={24} className="text-pink-300" />
              </div>

              {orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-white font-medium">Order #{order.id.slice(0, 8)}</p>
                          <p className="text-gray-400 text-sm">{new Date(order.date).toLocaleDateString()}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs ${
                          order.status === 'Delivered' || order.status === 'delivered' ? 'bg-green-500/20 text-green-300' :
                          order.status === 'Shipped' || order.status === 'shipped' ? 'bg-blue-500/20 text-blue-300' :
                          'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-center mt-3">
                        <p className="text-gray-400 text-sm">{order.items?.length || 0} item(s)</p>
                        <p className="text-white font-semibold">${order.total.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Package size={48} className="text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400">No orders yet</p>
                  <Link to="/bras">
                    <Button className="mt-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white">
                      Start Shopping
                    </Button>
                  </Link>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
            >
              <h3 className="text-xl text-white mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Link to="/wishlist">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white/20 text-white hover:bg-white/10"
                  >
                    <Heart size={18} className="mr-2" />
                    My Wishlist
                  </Button>
                </Link>
                <Link to="/addresses">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white/20 text-white hover:bg-white/10"
                  >
                    <MapPin size={18} className="mr-2" />
                    Saved Addresses
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Logout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                onClick={handleLogout}
                variant="outline"
                className="w-full border-red-500/50 text-red-300 hover:bg-red-500/20"
              >
                <LogOut size={18} className="mr-2" />
                Sign Out
              </Button>
            </motion.div>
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

