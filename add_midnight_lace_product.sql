-- Insert "The Midnight Lace Plunge Push-Up" product into Supabase
-- This product will appear in the Bras category with Push-Up filter

INSERT INTO products (
  name,
  description,
  price,
  original_price,
  category,
  subcategory,
  images,
  colors,
  sizes,
  features,
  stock,
  is_new,
  is_bestseller
) VALUES (
  'The Midnight Lace Plunge Push-Up',
  'Experience ultimate comfort and support with our Midnight Lace Plunge Push-Up bra. Featuring delicate lace detailing, this push-up bra enhances your natural curves while providing all-day comfort. Perfect for everyday wear or special occasions.',
  49.99,
  59.99,
  'Bras',
  'Push-Up',
  -- All color variant images
  ARRAY[
    '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Black.png',
    '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Blue.png',
    '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Light Peach.png',
    '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Maroon.png',
    '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Purple.png',
    '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Red.png',
    '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Royal Blue.png'
  ],
  -- Color options with hex values and image paths
  '[
    {
      "name": "Black",
      "value": "#000000",
      "image": "/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Black.png"
    },
    {
      "name": "Blue",
      "value": "#0000FF",
      "image": "/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Blue.png"
    },
    {
      "name": "Light Peach",
      "value": "#FFDAB9",
      "image": "/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Light Peach.png"
    },
    {
      "name": "Maroon",
      "value": "#800000",
      "image": "/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Maroon.png"
    },
    {
      "name": "Purple",
      "value": "#800080",
      "image": "/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Purple.png"
    },
    {
      "name": "Red",
      "value": "#DC2626",
      "image": "/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Red.png"
    },
    {
      "name": "Royal Blue",
      "value": "#4169E1",
      "image": "/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Royal Blue.png"
    }
  ]'::jsonb,
  -- Standard bra sizes
  ARRAY['32A', '32B', '32C', '32D', '34A', '34B', '34C', '34D', '34DD', '36A', '36B', '36C', '36D', '36DD', '38B', '38C', '38D', '38DD', '40B', '40C', '40D', '40DD'],
  -- Product features
  ARRAY['Push-Up', 'Lace', 'Plunge', 'Underwire', 'Adjustable Straps', 'Comfortable'],
  50,
  true,
  true
);

