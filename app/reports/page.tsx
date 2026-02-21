import {
  SalesReport,
  InventoryReport,
  ProductPerformance,
  CategoryPerformance,
  UserActivity,
} from "@/types/reports";

const reportsApiUrl =
  process.env.NEXT_PUBLIC_REPORTS_API_URL || "http://localhost:8001";

async function getSalesReport(): Promise<SalesReport | null> {
  try {
    const res = await fetch(`${reportsApiUrl}/reports/sales`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

async function getInventoryReport(): Promise<InventoryReport | null> {
  try {
    const res = await fetch(`${reportsApiUrl}/reports/inventory`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

async function getProductPerformance(): Promise<ProductPerformance[]> {
  try {
    const res = await fetch(`${reportsApiUrl}/reports/products`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function getCategoryPerformance(): Promise<CategoryPerformance[]> {
  try {
    const res = await fetch(`${reportsApiUrl}/reports/categories`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function getUserActivity(): Promise<UserActivity[]> {
  try {
    const res = await fetch(`${reportsApiUrl}/reports/users`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function ReportsPage() {
  const [sales, inventory, products, categories, users] = await Promise.all([
    getSalesReport(),
    getInventoryReport(),
    getProductPerformance(),
    getCategoryPerformance(),
    getUserActivity(),
  ]);

  const hasData = sales || inventory || products.length > 0 || categories.length > 0 || users.length > 0;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Reports Dashboard
        </h2>

        {!hasData && (
          <div className="text-center py-12">
            <p className="text-zinc-600 dark:text-zinc-400">
              Unable to load reports. Make sure the reports service is running at{" "}
              {reportsApiUrl}
            </p>
          </div>
        )}

        {/* Sales & Inventory Summary Cards */}
        {(sales || inventory) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sales Summary */}
            {sales && (
              <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                  Sales Summary
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Total Revenue
                    </p>
                    <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                      ${Number(sales.total_revenue).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Total Orders
                    </p>
                    <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                      {sales.total_orders}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Avg Order Value
                    </p>
                    <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                      ${Number(sales.average_order_value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Pending / Completed
                    </p>
                    <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                      {sales.pending_orders} / {sales.completed_orders}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Inventory Summary */}
            {inventory && (
              <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                  Inventory Summary
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Total Products
                    </p>
                    <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                      {inventory.total_products}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Available Stock
                    </p>
                    <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                      {inventory.available_stock}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Total Stock / Reserved
                    </p>
                    <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                      {inventory.total_stock} / {inventory.total_reserved}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Low Stock Products
                    </p>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                      {inventory.low_stock_products}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Product Performance Table */}
        {products.length > 0 && (
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                Product Performance
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
                    <th className="text-left px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Units Sold
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Revenue
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Reserved
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {products.map((product) => (
                    <tr
                      key={product.product_id}
                      className="hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50">
                        {product.product_name}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-600 dark:text-zinc-400">
                        {product.category_name}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50 text-right">
                        {product.units_sold}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50 text-right">
                        ${Number(product.revenue).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50 text-right">
                        {product.current_stock}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50 text-right">
                        {product.reserved}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Category Performance Table */}
        {categories.length > 0 && (
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                Category Performance
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
                    <th className="text-left px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Products
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Units Sold
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Total Revenue
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {categories.map((category) => (
                    <tr
                      key={category.category_id}
                      className="hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50">
                        {category.category_name}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50 text-right">
                        {category.product_count}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50 text-right">
                        {category.units_sold}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50 text-right">
                        ${Number(category.total_revenue).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* User Activity Table */}
        {users.length > 0 && (
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                User Activity
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
                    <th className="text-left px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Orders
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Total Spent
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {users.map((user) => (
                    <tr
                      key={user.user_id}
                      className="hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50">
                        {user.user_name}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-600 dark:text-zinc-400">
                        {user.user_email}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50 text-right">
                        {user.total_orders}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50 text-right">
                        ${Number(user.total_spent).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
