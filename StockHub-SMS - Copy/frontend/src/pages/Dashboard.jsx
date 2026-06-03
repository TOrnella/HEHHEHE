import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../api/dashboard';
import StatCard from '../components/common/StatCard';
import { Package, Warehouse, ArrowLeftRight, DollarSign, AlertTriangle, TrendingUp, TrendingDown, Box } from 'lucide-react';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then((res) => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-rust border-t-transparent" />
      </div>
    );
  }

  const stats = data?.stats;
  const recentTransactions = data?.recentTransactions || [];

  const quickLinks = [
    { to: '/products', label: 'Manage Products', icon: Package, desc: 'View and manage inventory' },
    { to: '/warehouses', label: 'Warehouses', icon: Warehouse, desc: 'Manage storage locations' },
    { to: '/transactions', label: 'Stock Transactions', icon: ArrowLeftRight, desc: 'Record stock movement' },
    { to: '/reports', label: 'Reports', icon: TrendingUp, desc: 'Generate inventory reports' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="page-title">Dashboard</h1>
        <p className="text-graphite/60 mt-1">Overview of your stock management system</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Package} label="Total Products" value={stats?.totalProducts || 0} color="rust" />
        <StatCard icon={Warehouse} label="Warehouses" value={stats?.totalWarehouses || 0} color="blue" />
        <StatCard icon={DollarSign} label="Stock Value (RWF)" value={stats?.totalStockValue?.toLocaleString() || 0} color="green" />
        <StatCard icon={AlertTriangle} label="Low Stock Items" value={stats?.lowStockProducts || 0} color="ember" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-ink mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.to} to={link.to} className="card hover:shadow-md transition-all duration-200 group">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-ink text-ink group-hover:bg-rust transition-all duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-ink group-hover:text-rust transition-colors">{link.label}</h3>
                      <p className="text-sm text-graphite/60 mt-0.5">{link.desc}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-ink mb-4">Activity Summary</h2>
          <div className="card space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-50">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-graphite/70">Stock In</span>
              </div>
              <span className="font-semibold text-ink">{stats?.stockInCount || 0}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-50">
              <div className="flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-red-600" />
                <span className="text-sm text-graphite/70">Stock Out</span>
              </div>
              <span className="font-semibold text-ink">{stats?.stockOutCount || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {recentTransactions.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-ink mb-4">Recent Transactions</h2>
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-4 font-medium text-ink">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-ink">Type</th>
                  <th className="text-left py-3 px-4 font-medium text-ink">Product</th>
                  <th className="text-left py-3 px-4 font-medium text-ink">Qty</th>
                  <th className="text-left py-3 px-4 font-medium text-ink">Recorded By</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((t) => (
                  <tr key={t._id} className="border-b border-gray-50 hover:bg-cream/50 transition-colors">
                    <td className="py-3 px-4 text-graphite/80">{new Date(t.transactionDate).toLocaleDateString()}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${t.transactionType === 'STOCK_IN' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {t.transactionType === 'STOCK_IN' ? 'IN' : 'OUT'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-graphite/80">{t.productCode}</td>
                    <td className="py-3 px-4 font-medium">{t.quantityMoved}</td>
                    <td className="py-3 px-4 text-graphite/60">{t.userId?.fullName || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
