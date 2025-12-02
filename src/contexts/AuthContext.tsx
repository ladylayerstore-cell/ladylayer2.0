import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { User as SupabaseUser } from '@supabase/supabase-js';

interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  addresses?: Address[];
  orders?: Order[];
}

interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

interface Order {
  id: string;
  date: string;
  status: string;
  total: number;
  items: any[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string; needsConfirmation?: boolean }>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  updatePassword: (newPassword: string) => Promise<{ success: boolean; error?: string }>;
  addToWishlist: (productId: string) => Promise<{ success: boolean; error?: string }>;
  removeFromWishlist: (productId: string) => Promise<{ success: boolean; error?: string }>;
  isInWishlist: (productId: string) => boolean;
  wishlistItems: string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Load user from Supabase session on mount
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        loadUserProfile(session.user);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        loadUserProfile(session.user);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadUserProfile = async (supabaseUser: SupabaseUser) => {
    try {
      let userData: User = {
        id: supabaseUser.id,
        email: supabaseUser.email || '',
        name: supabaseUser.user_metadata?.name || supabaseUser.user_metadata?.full_name || 'User',
        phone: supabaseUser.user_metadata?.phone || '',
        addresses: [],
        orders: []
      };

      // Try to load from profiles table first (if it exists)
      try {
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', supabaseUser.id)
          .single();

        if (!profileError && profileData) {
          userData = {
            ...userData,
            name: profileData.name || profileData.full_name || userData.name,
            phone: profileData.phone || userData.phone,
          };
        }
      } catch (err) {
        // Profiles table might not exist - use user_metadata instead
      }

      // Load addresses from database
      try {
        const { data: addressesData } = await supabase
          .from('addresses')
          .select('*')
          .eq('user_id', supabaseUser.id)
          .order('is_default', { ascending: false });

        if (addressesData) {
          userData.addresses = addressesData.map(addr => ({
            id: addr.id,
            name: addr.name,
            street: addr.street,
            city: addr.city,
            state: addr.state,
            zipCode: addr.zip_code,
            country: addr.country,
            isDefault: addr.is_default,
          }));
        }
      } catch (err) {
        // Silently handle address loading errors
      }

      // Load orders from database
      try {
        const { data: ordersData } = await supabase
          .from('orders')
          .select('*')
          .eq('user_id', supabaseUser.id)
          .order('created_at', { ascending: false })
          .limit(10);

        if (ordersData) {
          userData.orders = ordersData.map(order => ({
            id: order.id,
            date: order.created_at,
            status: order.status,
            total: order.total,
            items: order.items || [],
          }));
        }
      } catch (err) {
        // Silently handle order loading errors
      }

      setUser(userData);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        // Provide more specific error messages
        if (error.message.includes('Email not confirmed')) {
          return { success: false, error: 'Please check your email and confirm your account before signing in.' };
        }
        if (error.message.includes('Invalid login credentials')) {
          return { success: false, error: 'Invalid email or password. Please try again.' };
        }
        return { success: false, error: error.message || 'Login failed. Please try again.' };
      }

      if (data.user) {
        await loadUserProfile(data.user);
        return { success: true };
      }
      return { success: false, error: 'Login failed. Please try again.' };
    } catch (error: any) {
      return { success: false, error: error.message || 'An error occurred during login.' };
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string; needsConfirmation?: boolean }> => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name,
            full_name: name,
          },
          emailRedirectTo: `${window.location.origin}/account`,
        },
      });

      if (error) {
        if (error.message.includes('already registered')) {
          return { success: false, error: 'An account with this email already exists. Please sign in instead.' };
        }
        return { success: false, error: error.message || 'Signup failed. Please try again.' };
      }

      if (data.user) {
        // Check if email confirmation is required
        const needsConfirmation = !data.session && data.user.email_confirmed_at === null;

        // Create a profile record in the profiles table (if it exists)
        // This ensures user data is properly stored even if email confirmation is pending
        try {
          const { error: profileError } = await supabase
            .from('profiles')
            .upsert({
              id: data.user.id,
              email: data.user.email || email,
              name: name,
              full_name: name,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            }, {
              onConflict: 'id'
            });

          if (profileError) {
            // If profiles table doesn't exist, that's okay - we'll use user_metadata
          }
        } catch (profileErr: any) {
          // Profiles table might not exist - that's fine, we use user_metadata
        }

        // If we have a session (email confirmation disabled), load the profile
        if (data.session) {
          await loadUserProfile(data.user);
          return { success: true };
        } else {
          // Email confirmation required
          return { 
            success: true, 
            needsConfirmation: true,
            error: 'Please check your email to confirm your account before signing in.'
          };
        }
      }
      return { success: false, error: 'Signup failed. Please try again.' };
    } catch (error: any) {
      return { success: false, error: error.message || 'An error occurred during signup.' };
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const updateUser = async (userData: Partial<User>) => {
    if (user) {
      try {
        // Update user metadata in Supabase
        const { error } = await supabase.auth.updateUser({
          data: {
            name: userData.name || user.name,
            full_name: userData.name || user.name,
            phone: userData.phone || user.phone,
          },
        });

        if (error) {
          return;
        }

        // Update local state
        const updatedUser = { ...user, ...userData };
        setUser(updatedUser);
      } catch (error) {
        // Silently handle update errors
      }
    }
  };

  const resetPassword = async (email: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        return { success: false, error: error.message || 'Failed to send reset email. Please try again.' };
      }

      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message || 'An error occurred. Please try again.' };
    }
  };

  const updatePassword = async (newPassword: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        return { success: false, error: error.message || 'Failed to update password. Please try again.' };
      }

      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message || 'An error occurred. Please try again.' };
    }
  };

  const [wishlistItems, setWishlistItems] = useState<string[]>([]);

  // Load wishlist on user change
  useEffect(() => {
    if (user?.id) {
      loadWishlist();
    } else {
      setWishlistItems([]);
    }
  }, [user?.id]);

  const loadWishlist = async () => {
    if (!user?.id) return;

    try {
      const { data } = await supabase
        .from('wishlist')
        .select('product_id')
        .eq('user_id', user.id);

      if (data) {
        setWishlistItems(data.map(item => item.product_id));
      }
    } catch (error) {
      // Silently handle error
    }
  };

  const addToWishlist = async (productId: string): Promise<{ success: boolean; error?: string }> => {
    if (!user?.id) {
      return { success: false, error: 'Please login to add items to wishlist' };
    }

    try {
      const { error } = await supabase
        .from('wishlist')
        .insert([{ user_id: user.id, product_id: productId }]);

      if (error) {
        if (error.code === '23505') {
          // Already in wishlist
          return { success: true };
        }
        throw error;
      }

      setWishlistItems([...wishlistItems, productId]);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to add to wishlist' };
    }
  };

  const removeFromWishlist = async (productId: string): Promise<{ success: boolean; error?: string }> => {
    if (!user?.id) return { success: false, error: 'Not authenticated' };

    try {
      const { error } = await supabase
        .from('wishlist')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);

      if (error) throw error;

      setWishlistItems(wishlistItems.filter(id => id !== productId));
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to remove from wishlist' };
    }
  };

  const isInWishlist = (productId: string): boolean => {
    return wishlistItems.includes(productId);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateUser,
        resetPassword,
        updatePassword,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        wishlistItems,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

