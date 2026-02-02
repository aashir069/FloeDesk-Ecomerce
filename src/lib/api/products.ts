import { supabase } from '@/integrations/supabase/client';

export interface DbProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string | null;
  short_description: string | null;
  category_id: string | null;
  base_price: number;
  price_range: string | null;
  min_order_qty: number;
  lead_time: string | null;
  rating: number;
  review_count: number;
  is_new: boolean;
  is_sale: boolean;
  is_eco: boolean;
  is_active: boolean;
  stock_quantity: number;
  materials: string[] | null;
  features: string[] | null;
  created_at: string;
  updated_at: string;
  category?: DbCategory | null;
  product_images?: DbProductImage[];
  product_sizes?: DbProductSize[];
  product_colors?: DbProductColor[];
  pricing_tiers?: DbPricingTier[];
}

export interface DbCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface DbProductImage {
  id: string;
  product_id: string;
  image_url: string;
  alt_text: string | null;
  sort_order: number;
  is_primary: boolean;
}

export interface DbProductSize {
  id: string;
  product_id: string;
  name: string;
  dimensions: string | null;
  price: number;
}

export interface DbProductColor {
  id: string;
  product_id: string;
  name: string;
  hex_color: string;
}

export interface DbPricingTier {
  id: string;
  product_id: string;
  min_qty: number;
  max_qty: number | null;
  price_per_unit: number;
}

export async function fetchProducts(): Promise<DbProduct[]> {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      category:categories(*),
      product_images(*),
      product_sizes(*),
      product_colors(*),
      pricing_tiers(*)
    `)
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    throw error;
  }

  return data || [];
}

export async function fetchProductBySlug(slug: string): Promise<DbProduct | null> {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      category:categories(*),
      product_images(*),
      product_sizes(*),
      product_colors(*),
      pricing_tiers(*)
    `)
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }

  return data;
}

export async function fetchCategories(): Promise<DbCategory[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('sort_order');

  if (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }

  return data || [];
}

export async function fetchProductsByCategory(categorySlug: string): Promise<DbProduct[]> {
  const { data: category } = await supabase
    .from('categories')
    .select('id')
    .eq('slug', categorySlug)
    .single();

  if (!category) return [];

  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      category:categories(*),
      product_images(*),
      product_sizes(*),
      product_colors(*),
      pricing_tiers(*)
    `)
    .eq('category_id', category.id)
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }

  return data || [];
}
