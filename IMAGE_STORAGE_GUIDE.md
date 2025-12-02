# Image Storage Guide - GitHub/Public Folder

Since we're using Supabase free tier, we store all product images in the `public/` folder, which gets deployed with your code to GitHub.

## Folder Structure

Organize your images like this:

```
public/
├── products/
│   ├── bras/
│   │   ├── luxury-lace-bra-1.jpg
│   │   ├── luxury-lace-bra-2.jpg
│   │   ├── luxury-lace-bra-black.jpg
│   │   └── luxury-lace-bra-white.jpg
│   ├── lingerie/
│   │   ├── silk-bodysuit-1.jpg
│   │   └── silk-bodysuit-2.jpg
│   ├── panties/
│   │   └── ...
│   ├── sleep-lounge/
│   │   └── ...
│   └── sets/
│       └── ...
└── hero1.jpg
└── hero2.png
```

## Image Paths in Database

When adding products to Supabase, use paths relative to the `public` folder:

### Example Paths:
- `/products/bras/luxury-lace-bra-1.jpg`
- `/products/lingerie/silk-bodysuit-1.jpg`
- `/products/panties/thong-black.jpg`

**Important**: Always start with `/` - this makes it relative to the public folder root.

## Adding Images

### Method 1: Direct Upload to GitHub

1. Navigate to your repository on GitHub
2. Go to the `public/products/` folder
3. Click "Add file" → "Upload files"
4. Upload your images
5. Commit the changes

### Method 2: Local Development

1. Add images to `public/products/{category}/` folder locally
2. Commit and push to GitHub:
   ```bash
   git add public/products/
   git commit -m "Add product images"
   git push
   ```

## Image Naming Convention

Use descriptive, consistent names:

**Format**: `{product-name}-{variant}-{number}.jpg`

Examples:
- `luxury-lace-bra-1.jpg` (main image)
- `luxury-lace-bra-2.jpg` (secondary image)
- `luxury-lace-bra-black.jpg` (color variant)
- `luxury-lace-bra-white.jpg` (color variant)

## Image Requirements

### Recommended Specifications:
- **Format**: JPG or PNG
- **Size**: Optimize images (aim for 200-500KB each)
- **Dimensions**: 
  - Product images: 800x1000px (3:4 aspect ratio)
  - Hero images: 1920x1080px (16:9 aspect ratio)
- **Quality**: High quality but optimized for web

### Image Optimization Tools:
- [TinyPNG](https://tinypng.com/) - Compress images
- [Squoosh](https://squoosh.app/) - Google's image optimizer
- [ImageOptim](https://imageoptim.com/) - Mac app

## Using Images in Code

Images in the `public` folder are automatically served at the root:

```typescript
// In your product data
{
  images: [
    '/products/bras/luxury-lace-bra-1.jpg',
    '/products/bras/luxury-lace-bra-2.jpg'
  ]
}

// In React components
<img src="/products/bras/luxury-lace-bra-1.jpg" alt="Luxury Lace Bra" />
```

## GitHub File Size Limits

- **Individual files**: 100MB max (but keep images much smaller!)
- **Repository size**: 1GB recommended max
- **Large files**: Consider using Git LFS for very large images

## Best Practices

1. **Optimize before upload** - Compress images to reduce file size
2. **Use consistent naming** - Makes it easier to manage
3. **Organize by category** - Keep folder structure clean
4. **Version control** - Commit images with descriptive messages
5. **CDN alternative** - For production, consider using a CDN (Cloudflare, etc.)

## Example: Adding a New Product

1. **Prepare images**:
   - Optimize images (compress, resize)
   - Name them: `product-name-1.jpg`, `product-name-2.jpg`, etc.

2. **Upload to GitHub**:
   ```bash
   # Create category folder if needed
   mkdir -p public/products/bras
   
   # Copy images
   cp ~/Downloads/product-images/* public/products/bras/
   
   # Commit
   git add public/products/bras/
   git commit -m "Add images for luxury lace bra"
   git push
   ```

3. **Add to Supabase**:
   ```sql
   INSERT INTO products (name, images, ...)
   VALUES (
     'Luxury Lace Bra',
     ARRAY[
       '/products/bras/luxury-lace-bra-1.jpg',
       '/products/bras/luxury-lace-bra-2.jpg'
     ],
     ...
   );
   ```

## Troubleshooting

### Images not showing?
- Check the path starts with `/`
- Verify the file exists in `public/products/`
- Check browser console for 404 errors
- Ensure images are committed to GitHub

### Images too large?
- Use an image optimizer before uploading
- Consider converting to WebP format (better compression)
- Resize images to appropriate dimensions

### Need to update an image?
- Replace the file in `public/products/` with the same name
- Commit the change
- No need to update database (path stays the same)

