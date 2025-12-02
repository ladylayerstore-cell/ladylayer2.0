# Supabase Database Setup Guide

This guide will help you set up your Supabase database for the LadyLayer e-commerce site.

**Note**: We're using Supabase free tier, so we only store user data and orders. Product images are stored in GitHub (public folder) to save storage space.

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in your project details:
   - Name: `ladylayer` (or your preferred name)
   - Database Password: (choose a strong password)
   - Region: (choose closest to your users)
5. Click "Create new project"

## Step 2: Get Your API Keys

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy the following:
   - **Project URL** (this is your `VITE_SUPABASE_URL`)
   - **anon/public key** (this is your `VITE_SUPABASE_ANON_KEY`)

## Step 3: Set Up Environment Variables

1. Create a `.env` file in the root of your project (copy from `.env.example`)
2. Add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

3. **Important**: Add `.env` to your `.gitignore` file to keep your keys secure

## Step 4: Store Product Images in GitHub

Since we're using Supabase free tier, we'll store product images in the `public/` folder:

1. Add your product images to `public/products/` folder
2. Structure: `public/products/category/product-name-1.jpg`
3. Reference images in products using relative paths: `/products/category/product-name-1.jpg`
4. See `IMAGE_STORAGE_GUIDE.md` for detailed instructions

## Step 5: Create Database Tables

Run the following SQL in your Supabase SQL Editor (go to **SQL Editor** → **New Query**):

### Products Table

**Note**: Images are stored as paths (strings) pointing to GitHub/public folder, not as files in Supabase.

```sql
-- Create products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2),
  category TEXT NOT NULL,
  subcategory TEXT,
  -- Images stored as paths to GitHub/public folder
  -- Example: '/products/bras/luxury-lace-bra-1.jpg'
  images TEXT[] DEFAULT '{}',
  colors JSONB DEFAULT '[]',
  sizes TEXT[] DEFAULT '{}',
  features TEXT[] DEFAULT '{}',
  stock INTEGER DEFAULT 0,
  is_new BOOLEAN DEFAULT false,
  is_bestseller BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_subcategory ON products(subcategory);

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Products are viewable by everyone"
  ON products FOR SELECT
  USING (true);
```

### Orders Table

```sql
-- Create orders table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  total DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending',
  shipping_address JSONB,
  billing_address JSONB,
  items JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index
CREATE INDEX idx_orders_user_id ON orders(user_id);

-- Enable RLS
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Create policy: users can only see their own orders
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  USING (auth.uid() = user_id);

-- Create policy: users can insert their own orders
CREATE POLICY "Users can insert own orders"
  ON orders FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

### Profiles Table

```sql
-- Create profiles table to store user profile data
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index
CREATE INDEX idx_profiles_email ON profiles(email);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create policy: users can view their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Create policy: users can update their own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create policy: users can insert their own profile
CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Create a function to automatically create a profile when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.raw_user_meta_data->>'full_name', 'User'),
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', 'User')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a trigger to automatically create a profile when a user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### Addresses Table

```sql
-- Create addresses table
CREATE TABLE addresses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  street TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  zip_code TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'United States',
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index
CREATE INDEX idx_addresses_user_id ON addresses(user_id);

-- Enable RLS
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;

-- Create policy: users can manage their own addresses
CREATE POLICY "Users can manage own addresses"
  ON addresses
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

### Wishlist Table (Optional)

```sql
-- Create wishlist table
CREATE TABLE wishlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Create index
CREATE INDEX idx_wishlist_user_id ON wishlist(user_id);

-- Enable RLS
ALTER TABLE wishlist ENABLE ROW LEVEL SECURITY;

-- Create policy: users can manage their own wishlist
CREATE POLICY "Users can manage own wishlist"
  ON wishlist
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

## Step 6: Insert Sample Data (Optional)

**Important**: Before inserting products, make sure you've uploaded the images to `public/products/` folder!

You can insert sample products using the Supabase dashboard or SQL:

```sql
-- Example product insert (images point to public folder)
INSERT INTO products (name, description, price, original_price, category, subcategory, images, colors, sizes, features, stock, is_new, is_bestseller)
VALUES (
  'Luxury Lace Bra',
  'Beautiful lace bra with comfortable support',
  49.99,
  59.99,
  'Bras',
  'Lace',
  -- Images stored in public/products/bras/ folder
  ARRAY['/products/bras/luxury-lace-bra-1.jpg', '/products/bras/luxury-lace-bra-2.jpg'],
  '[{"name": "Black", "value": "#000000", "image": "/products/bras/luxury-lace-bra-black.jpg"}, {"name": "White", "value": "#FFFFFF", "image": "/products/bras/luxury-lace-bra-white.jpg"}]'::jsonb,
  ARRAY['32A', '32B', '34A', '34B', '36C'],
  ARRAY['Wireless', 'Lace', 'Comfortable'],
  50,
  true,
  true
);
```

**Image Path Format**:
- Store images in: `public/products/{category}/{product-name}-{number}.jpg`
- Reference in database as: `/products/{category}/{product-name}-{number}.jpg`
- The leading `/` makes it relative to the public folder root

## Step 7: Verify Setup

1. **Add product images to GitHub**:
   - Upload images to `public/products/` folder
   - See `IMAGE_STORAGE_GUIDE.md` for detailed instructions

2. **Restart your development server**:
   ```bash
   npm run dev
   ```

3. **Test authentication**:
   - Try signing up - it should use Supabase Auth
   - Check the browser console for any errors

4. **Test product loading**:
   - Add a test product to Supabase with image paths
   - Verify images load correctly from public folder

## Storage Strategy Summary

### Stored in Supabase (Free Tier):
- ✅ User profiles and authentication
- ✅ Orders and order history
- ✅ User addresses
- ✅ Wishlist items
- ✅ Product metadata (name, price, description, etc.)
- ✅ Product image paths (as strings)

### Stored in GitHub/Public Folder:
- ✅ All product images
- ✅ Hero images
- ✅ Static assets

This approach maximizes your Supabase free tier usage while keeping all images accessible!

## Security Notes

- Never commit your `.env` file to version control
- The `anon` key is safe to use in client-side code (it's public)
- Row Level Security (RLS) policies protect your data
- Product images in public folder are publicly accessible (by design)

## Next Steps

- Upload product images to `public/products/` (see `IMAGE_STORAGE_GUIDE.md`)
- Add products to Supabase with image paths
- Set up email templates in Supabase Auth settings
- Configure OAuth providers if needed
- Monitor usage in Supabase dashboard

