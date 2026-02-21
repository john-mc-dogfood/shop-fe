export interface SalesReport {
  total_revenue: string;
  total_orders: number;
  average_order_value: string;
  pending_orders: number;
  completed_orders: number;
}

export interface InventoryReport {
  total_products: number;
  total_stock: number;
  total_reserved: number;
  available_stock: number;
  low_stock_products: number;
}

export interface ProductPerformance {
  product_id: number;
  product_name: string;
  category_name: string;
  units_sold: number;
  revenue: string;
  current_stock: number;
  reserved: number;
}

export interface CategoryPerformance {
  category_id: number;
  category_name: string;
  product_count: number;
  total_revenue: string;
  units_sold: number;
}

export interface UserActivity {
  user_id: number;
  user_name: string;
  user_email: string;
  total_orders: number;
  total_spent: string;
}
