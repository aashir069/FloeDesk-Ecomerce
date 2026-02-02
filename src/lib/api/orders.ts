import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';

export interface CreateOrderData {
  subtotal: number;
  shipping_cost: number;
  tax_amount: number;
  discount_amount: number;
  total_amount: number;
  discount_code?: string;
  shipping_address: Record<string, unknown>;
  billing_address: Record<string, unknown>;
  shipping_method: string;
  items: OrderItemData[];
}

export interface OrderItemData {
  product_id?: string;
  product_name: string;
  product_sku: string;
  size_name?: string;
  color_name?: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface DbOrder {
  id: string;
  order_number: string;
  user_id: string | null;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  subtotal: number;
  shipping_cost: number;
  tax_amount: number;
  discount_amount: number;
  total_amount: number;
  discount_code: string | null;
  shipping_address: Json | null;
  billing_address: Json | null;
  shipping_method: string | null;
  tracking_number: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  order_items?: DbOrderItem[];
}

export interface DbOrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  product_sku: string;
  size_name: string | null;
  color_name: string | null;
  quantity: number;
  unit_price: number;
  total_price: number;
  created_at: string;
}

export async function createOrder(orderData: CreateOrderData): Promise<DbOrder | null> {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('You must be logged in to place an order');
  }

  // Generate a temporary order number (will be replaced by trigger)
  const tempOrderNumber = 'FD-' + Date.now().toString();

  // Create the order
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      order_number: tempOrderNumber,
      user_id: user.id,
      subtotal: orderData.subtotal,
      shipping_cost: orderData.shipping_cost,
      tax_amount: orderData.tax_amount,
      discount_amount: orderData.discount_amount,
      total_amount: orderData.total_amount,
      discount_code: orderData.discount_code,
      shipping_address: orderData.shipping_address as Json,
      billing_address: orderData.billing_address as Json,
      shipping_method: orderData.shipping_method,
    })
    .select()
    .single();

  if (orderError) {
    console.error('Error creating order:', orderError);
    throw orderError;
  }

  // Create order items
  const orderItems = orderData.items.map(item => ({
    order_id: order.id,
    product_id: item.product_id || null,
    product_name: item.product_name,
    product_sku: item.product_sku,
    size_name: item.size_name || null,
    color_name: item.color_name || null,
    quantity: item.quantity,
    unit_price: item.unit_price,
    total_price: item.total_price,
  }));

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems);

  if (itemsError) {
    console.error('Error creating order items:', itemsError);
    throw itemsError;
  }

  return order as unknown as DbOrder;
}

export async function fetchUserOrders(): Promise<DbOrder[]> {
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

export async function fetchOrderById(orderId: string): Promise<DbOrder | null> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items(*)
    `)
    .eq('id', orderId)
    .single();

  if (error) {
    console.error('Error fetching order:', error);
    return null;
  }

  return data as unknown as DbOrder;
}
