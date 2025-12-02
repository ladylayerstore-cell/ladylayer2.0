# Product Images Folder

This folder contains all product images for the LadyLayer e-commerce site.

## Folder Structure

```
products/
├── bras/          # Bra product images
├── lingerie/      # Lingerie product images
├── panties/       # Panty product images
├── sleep-lounge/  # Sleep & lounge wear images
└── sets/          # Lingerie set images
```

## Adding Images

1. **Organize by category**: Place images in the appropriate category folder
2. **Naming convention**: Use descriptive names like `product-name-1.jpg`
3. **Optimize images**: Compress before uploading (aim for 200-500KB)
4. **Multiple images**: Use numbered suffixes (`-1.jpg`, `-2.jpg`, etc.)

## Example

For a product called "Luxury Lace Bra":
- Main image: `bras/luxury-lace-bra-1.jpg`
- Secondary: `bras/luxury-lace-bra-2.jpg`
- Color variant: `bras/luxury-lace-bra-black.jpg`

## Database Reference

When adding products to Supabase, reference images like this:
```sql
images: ARRAY['/products/bras/luxury-lace-bra-1.jpg', '/products/bras/luxury-lace-bra-2.jpg']
```

The leading `/` makes it relative to the public folder root.

## See Also

- `IMAGE_STORAGE_GUIDE.md` - Complete guide for image management
- `SUPABASE_SETUP.md` - Database setup instructions

