# Quick Start Guide - Supabase Setup

Your Supabase credentials have been configured! Here's what to do next:

## ✅ Step 1: Environment Variables (DONE)

Your `.env` file has been created with:
- **Supabase URL**: `https://aixnpwcqfelbdazrpber.supabase.co`
- **API Key**: Configured

## 📋 Step 2: Create Database Tables

Go to your Supabase dashboard and run the SQL scripts:

1. **Open Supabase Dashboard**: https://app.supabase.com
2. **Go to SQL Editor** → **New Query**
3. **Copy and run the SQL from `SUPABASE_SETUP.md`**

The main tables you need:
- `products` - Product catalog
- `orders` - Order history
- `addresses` - User addresses
- `wishlist` - User wishlists (optional)

## 🖼️ Step 3: Add Product Images

1. Create folders in `public/products/`:
   ```
   public/products/bras/
   public/products/lingerie/
   public/products/panties/
   public/products/sleep-lounge/
   public/products/sets/
   ```

2. Upload your product images to these folders
3. See `IMAGE_STORAGE_GUIDE.md` for detailed instructions

## 🧪 Step 4: Test the Connection

1. **Restart your dev server** (if running):
   ```bash
   # Stop current server (Ctrl+C)
   npm run dev
   ```

2. **Test Authentication**:
   - Go to `/signup` and create an account
   - Should connect to Supabase successfully

3. **Check Browser Console**:
   - Open DevTools (F12)
   - Look for any Supabase connection errors

## 📝 Step 5: Add Sample Products

Once tables are created, add a test product:

```sql
INSERT INTO products (name, description, price, category, images, colors, sizes, features, stock, is_new)
VALUES (
  'Test Bra',
  'A test product to verify everything works',
  49.99,
  'Bras',
  ARRAY['/products/bras/test-bra-1.jpg'],
  '[{"name": "Black", "value": "#000000"}]'::jsonb,
  ARRAY['32A', '32B', '34A'],
  ARRAY['Comfortable', 'Wireless'],
  10,
  true
);
```

## 🚀 You're Ready!

Once the database tables are created, your site will:
- ✅ Authenticate users via Supabase
- ✅ Load products from Supabase
- ✅ Store orders in Supabase
- ✅ Display images from GitHub/public folder

## 🔍 Troubleshooting

**Connection Issues?**
- Verify `.env` file exists and has correct values
- Restart dev server after creating `.env`
- Check Supabase dashboard for project status

**Authentication Not Working?**
- Make sure you've run the SQL scripts to create tables
- Check browser console for errors
- Verify RLS policies are set up correctly

**Products Not Loading?**
- Verify products table exists
- Check that you've added at least one product
- Ensure image paths are correct (start with `/`)

## 📚 Documentation

- `SUPABASE_SETUP.md` - Complete database setup
- `IMAGE_STORAGE_GUIDE.md` - Image management guide
- `README.md` - General project info

