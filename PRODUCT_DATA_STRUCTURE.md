# Product Data Structure

## Current Setup (Development)

### Products: Local Mock Data
- **Location**: `src/data/mockProducts.ts`
- **Images**: Loaded from `public/products/` folder
- **Purpose**: Fast development, no database needed for products

### User Data: Supabase Only
- **Orders**: Stored in Supabase `orders` table
- **User Profiles**: Stored in Supabase `profiles` table  
- **Addresses**: Stored in Supabase `addresses` table
- **Wishlist**: Stored in Supabase `wishlist` table
- **Authentication**: Supabase Auth

## Image Storage

### Hero Images
- **Location**: `public/hero1.jpg`, `public/hero2.png`
- **Usage**: Homepage hero section
- **Current**: `/hero1.jpg` (loaded from public folder)

### Product Images
- **Location**: `public/products/{category}/{product-name}/`
- **Example**: `/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Black.png`
- **Usage**: All product images loaded from GitHub/public folder

## Adding New Products

### Step 1: Add Images
1. Add images to `public/products/{category}/` folder
2. Use descriptive names: `product-name-color.png`

### Step 2: Add to Mock Data
1. Open `src/data/mockProducts.ts`
2. Add new product object to `mockProducts` array:

```typescript
{
  id: 'unique-product-id',
  name: 'Product Name',
  description: 'Product description',
  price: 49.99,
  originalPrice: 59.99, // optional
  category: 'Bras', // or 'Lingerie', 'Panties', etc.
  subcategory: 'Push-Up', // optional
  images: [
    '/products/bras/product-name/color1.png',
    '/products/bras/product-name/color2.png'
  ],
  colors: [
    { name: 'Black', value: '#000000', image: '/products/bras/product-name/black.png' }
  ],
  sizes: ['32A', '32B', '34A'],
  features: ['Push-Up', 'Lace'],
  stock: 50,
  isNew: true,
  isBestseller: false
}
```

## Production Considerations

### Option 1: Keep Mock Data (Recommended for small catalogs)
- Products stay in `mockProducts.ts`
- Images from GitHub/public folder
- Simple, fast, no database queries needed

### Option 2: Switch to Supabase (For large catalogs)
- Move products to Supabase `products` table
- Update `src/App.tsx` to use `fetchProducts()` instead of `mockProducts`
- Images still from GitHub/public folder (not stored in Supabase)

## Current Product

**The Midnight Lace Plunge Push-Up**
- ID: `midnight-lace-pushup`
- Category: Bras
- Subcategory: Push-Up
- 7 colors available
- 22 sizes (32A to 40DD)
- Images: `/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/`

## File Structure

```
src/
├── data/
│   └── mockProducts.ts    ← Product data (development)
├── services/
│   └── products.ts        ← Supabase product service (not used for products)
└── components/
    └── BrasCategory.tsx    ← Uses mockProducts

public/
├── hero1.jpg              ← Hero image
├── hero2.png              ← Hero image (if exists)
└── products/
    └── bras/
        └── Push-Up Bra/
            └── The Midnight Lace Plunge Push-Up/
                ├── Black.png
                ├── Blue.png
                └── ... (other colors)
```

