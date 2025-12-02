# How to Verify Your Product is in Supabase

## Step 1: Check if Product Exists

1. Go to your **Supabase Dashboard**
2. Navigate to **Table Editor** → **products**
3. Check if you see "The Midnight Lace Plunge Push-Up" product

## Step 2: If Product Doesn't Exist

Run the SQL insert statement:

1. Go to **SQL Editor** → **New Query**
2. Open the file `add_midnight_lace_product.sql`
3. Copy the entire SQL statement
4. Paste it into Supabase SQL Editor
5. Click **Run** (or press Ctrl+Enter)

## Step 3: Verify Product Data

Make sure the product has:
- **category**: `Bras` (exactly this, case-sensitive)
- **subcategory**: `Push-Up`
- **images**: Array with all 7 image paths
- **colors**: JSONB array with all color options
- **sizes**: Array with bra sizes like `32A`, `34B`, etc.

## Step 4: Check Browser Console

1. Open your site in browser
2. Go to `/bras` page
3. Open Developer Tools (F12)
4. Check the **Console** tab
5. Look for:
   - "Fetching products from Supabase..."
   - "Products fetched: [...]"
   - "Converted products: [...]"
   - Any error messages

## Step 5: Common Issues

### Issue: "No products found"
**Solution**: Make sure you ran the SQL insert statement in Supabase

### Issue: Category doesn't match
**Solution**: The category must be exactly `Bras` (capital B, lowercase ras)

### Issue: Images not loading
**Solution**: Verify image paths in Supabase match the actual file paths in `public/products/`

### Issue: Console shows errors
**Solution**: Check the error message and verify:
- Supabase connection is working (check `.env` file)
- RLS policies allow reading products
- Product table exists

## Quick Test Query

Run this in Supabase SQL Editor to check if products exist:

```sql
SELECT id, name, category, subcategory, images, colors, sizes 
FROM products 
WHERE category = 'Bras';
```

If this returns no rows, you need to run the insert statement!

