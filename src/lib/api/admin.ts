import { supabase } from '@/integrations/supabase/client';
import type { DbProduct, DbCategory, DbProductImage, DbProductSize, DbProductColor, DbPricingTier } from './products';
import type { DbOrder } from './orders';

// Fetch all products (including inactive) for admin
export async function fetchAllProducts(): Promise<DbProduct[]> {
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
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    throw error;
  }

  return data || [];
}

// Fetch all orders for admin
export async function fetchAllOrders(): Promise<DbOrder[]> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items(*)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }

  return (data || []) as unknown as DbOrder[];
}

// Fetch all categories for admin
export async function fetchAllCategories(): Promise<DbCategory[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order');

  if (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }

  return data || [];
}

// Update order status
export async function updateOrderStatus(
  orderId: string, 
  status: DbOrder['status'],
  trackingNumber?: string
): Promise<DbOrder> {
  const updateData: { status: DbOrder['status']; tracking_number?: string } = { status };
  if (trackingNumber) {
    updateData.tracking_number = trackingNumber;
  }

  const { data, error } = await supabase
    .from('orders')
    .update(updateData)
    .eq('id', orderId)
    .select(`
      *,
      order_items(*)
    `)
    .single();

  if (error) {
    console.error('Error updating order:', error);
    throw error;
  }

  return data as unknown as DbOrder;
}

// Create product
export async function createProduct(productData: Partial<DbProduct>): Promise<DbProduct> {
  const { data, error } = await supabase
    .from('products')
    .insert(productData as any)
    .select()
    .single();

  if (error) {
    console.error('Error creating product:', error);
    throw error;
  }

  return data as DbProduct;
}

// Update product
export async function updateProduct(productId: string, productData: Partial<DbProduct>): Promise<DbProduct> {
  const { data, error } = await supabase
    .from('products')
    .update(productData as any)
    .eq('id', productId)
    .select()
    .single();

  if (error) {
    console.error('Error updating product:', error);
    throw error;
  }

  return data as DbProduct;
}

// Delete product
export async function deleteProduct(productId: string): Promise<void> {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', productId);

  if (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}

// Toggle product active status
export async function toggleProductActive(productId: string, isActive: boolean): Promise<DbProduct> {
  return updateProduct(productId, { is_active: isActive } as any);
}

// Create category
export async function createCategory(categoryData: Partial<DbCategory>): Promise<DbCategory> {
  const { data, error } = await supabase
    .from('categories')
    .insert(categoryData as any)
    .select()
    .single();

  if (error) {
    console.error('Error creating category:', error);
    throw error;
  }

  return data as DbCategory;
}

// Update category
export async function updateCategory(categoryId: string, categoryData: Partial<DbCategory>): Promise<DbCategory> {
  const { data, error } = await supabase
    .from('categories')
    .update(categoryData as any)
    .eq('id', categoryId)
    .select()
    .single();

  if (error) {
    console.error('Error updating category:', error);
    throw error;
  }

  return data as DbCategory;
}

// Delete category
export async function deleteCategory(categoryId: string): Promise<void> {
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', categoryId);

  if (error) {
    console.error('Error deleting category:', error);
    throw error;
  }
}

// Product images
export async function addProductImage(imageData: Omit<DbProductImage, 'id'>): Promise<DbProductImage> {
  const { data, error } = await supabase
    .from('product_images')
    .insert(imageData as any)
    .select()
    .single();

  if (error) {
    console.error('Error adding product image:', error);
    throw error;
  }

  return data as DbProductImage;
}

export async function deleteProductImage(imageId: string): Promise<void> {
  const { error } = await supabase
    .from('product_images')
    .delete()
    .eq('id', imageId);

  if (error) {
    console.error('Error deleting product image:', error);
    throw error;
  }
}

// Product sizes
export async function addProductSize(sizeData: Omit<DbProductSize, 'id'>): Promise<DbProductSize> {
  const { data, error } = await supabase
    .from('product_sizes')
    .insert(sizeData as any)
    .select()
    .single();

  if (error) {
    console.error('Error adding product size:', error);
    throw error;
  }

  return data as DbProductSize;
}

export async function deleteProductSize(sizeId: string): Promise<void> {
  const { error } = await supabase
    .from('product_sizes')
    .delete()
    .eq('id', sizeId);

  if (error) {
    console.error('Error deleting product size:', error);
    throw error;
  }
}

// Product colors
export async function addProductColor(colorData: Omit<DbProductColor, 'id'>): Promise<DbProductColor> {
  const { data, error } = await supabase
    .from('product_colors')
    .insert(colorData as any)
    .select()
    .single();

  if (error) {
    console.error('Error adding product color:', error);
    throw error;
  }

  return data as DbProductColor;
}

export async function deleteProductColor(colorId: string): Promise<void> {
  const { error } = await supabase
    .from('product_colors')
    .delete()
    .eq('id', colorId);

  if (error) {
    console.error('Error deleting product color:', error);
    throw error;
  }
}

// Pricing tiers
export async function addPricingTier(tierData: Omit<DbPricingTier, 'id'>): Promise<DbPricingTier> {
  const { data, error } = await supabase
    .from('pricing_tiers')
    .insert(tierData as any)
    .select()
    .single();

  if (error) {
    console.error('Error adding pricing tier:', error);
    throw error;
  }

  return data as DbPricingTier;
}

export async function deletePricingTier(tierId: string): Promise<void> {
  const { error } = await supabase
    .from('pricing_tiers')
    .delete()
    .eq('id', tierId);

  if (error) {
    console.error('Error deleting pricing tier:', error);
    throw error;
  }
}

// Dashboard stats
export interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  recentOrders: DbOrder[];
}

export async function fetchDashboardStats(): Promise<DashboardStats> {
  // Fetch products count
  const { count: productCount } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true });

  // Fetch orders
  const { data: orders, count: orderCount } = await supabase
    .from('orders')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .limit(5);

  // Calculate stats
  const allOrders = orders || [];
  const totalRevenue = allOrders.reduce((sum, order) => sum + Number(order.total_amount), 0);
  const pendingOrders = allOrders.filter(order => order.status === 'pending').length;

  // Fetch recent orders with items
  const { data: recentOrders } = await supabase
    .from('orders')
    .select(`
      *,
      order_items(*)
    `)
    .order('created_at', { ascending: false })
    .limit(5);

  return {
    totalProducts: productCount || 0,
    totalOrders: orderCount || 0,
    totalRevenue,
    pendingOrders,
    recentOrders: (recentOrders || []) as unknown as DbOrder[],
  };
}
