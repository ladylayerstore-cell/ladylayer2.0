import { supabase } from '../lib/supabase';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  images: string[];
  colors: { name: string; value: string; image?: string }[];
  sizes: string[];
  features: string[];
  stock: number;
  isNew: boolean;
  isBestseller: boolean;
  createdAt: string;
  updatedAt: string;
}

// Transform Supabase product to app product format
// Note: Images are stored as paths to public folder (e.g., '/products/bras/product-1.jpg')
function transformProduct(dbProduct: any): Product {
  return {
    id: dbProduct.id,
    name: dbProduct.name,
    description: dbProduct.description || '',
    price: parseFloat(dbProduct.price),
    originalPrice: dbProduct.original_price ? parseFloat(dbProduct.original_price) : undefined,
    category: dbProduct.category,
    subcategory: dbProduct.subcategory || undefined,
    // Images are paths relative to public folder (already in correct format from DB)
    images: (dbProduct.images || []).map((img: string) => img.startsWith('/') ? img : `/${img}`),
    colors: dbProduct.colors || [],
    sizes: dbProduct.sizes || [],
    features: dbProduct.features || [],
    stock: dbProduct.stock || 0,
    isNew: dbProduct.is_new || false,
    isBestseller: dbProduct.is_bestseller || false,
    createdAt: dbProduct.created_at,
    updatedAt: dbProduct.updated_at,
  };
}

// Fetch all products
export async function fetchProducts(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return [];
    }

    return (data || []).map(transformProduct);
  } catch (error) {
    return [];
  }
}

// Fetch products by category
export async function fetchProductsByCategory(category: string): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });

    if (error) {
      return [];
    }

    return (data || []).map(transformProduct);
  } catch (error) {
    return [];
  }
}

// Fetch product by ID
export async function fetchProductById(id: string): Promise<Product | null> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      return null;
    }

    return data ? transformProduct(data) : null;
  } catch (error) {
    return null;
  }
}

// Fetch products with filters (for BrasCategory)
export async function fetchProductsWithFilters(filters: {
  category?: string;
  bandSizes?: number[];
  cupSizes?: string[];
  styles?: string[];
  colors?: string[];
  priceRange?: number[];
}): Promise<Product[]> {
  try {
    let query = supabase.from('products').select('*');

    if (filters.category) {
      query = query.eq('category', filters.category);
    }

    // Apply other filters as needed
    // Note: Complex filtering might require additional logic

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) {
      return [];
    }

    let products = (data || []).map(transformProduct);

    // Apply client-side filtering for complex filters
    if (filters.priceRange && filters.priceRange.length === 2) {
      products = products.filter(
        (p) => p.price >= filters.priceRange![0] && p.price <= filters.priceRange![1]
      );
    }

    return products;
  } catch (error) {
    return [];
  }
}

