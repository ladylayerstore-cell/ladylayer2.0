-- Test Query: Check if products table exists and has any data
-- Run this first to verify your Supabase connection is working

-- 1. Check if products table exists
SELECT COUNT(*) as total_products FROM products;

-- 2. Check if any Bras category products exist
SELECT id, name, category, subcategory 
FROM products 
WHERE category = 'Bras';

-- 3. If the above returns 0 rows, you need to run add_midnight_lace_product.sql

