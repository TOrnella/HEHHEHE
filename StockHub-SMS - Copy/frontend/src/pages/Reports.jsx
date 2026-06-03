import { useState, useRef } from 'react';
import { getInventoryReport, getStockMovementReport } from '../api/reports';
import { FileText, Printer, Download, Package, Calendar } from 'lucide-react';

export default function Reports() {
  const [activeTab, setActiveTab] = useState('inventory');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });
  const reportRef = useRef(null);

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const res = await getInventoryReport();
      setData(res.data);
    } catch (e) {
      alert('Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const fetchStockMovement = async () => {
    setLoading(true);
    try {
      const res = await getStockMovementReport(dateRange);
      setData(res.data);
    } catch (e) {
      alert('Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setData(null);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    const content = reportRef.current?.innerHTML || '';
    printWindow.document.write(`
      <html>
        <head>
          <title>StockHub SMS Report</title>
          <style>
            body { font-family: 'Inter', sans-serif; padding: 40px; color: #1a1a1a; }
            h1 { font-size: 24px; margin-bottom: 8px; }
            h2 { font-size: 18px; margin-bottom: 16px; color: #666; }
            table { width: 100%; border-collapse: collapse; margin-top: 16px; }
            th { background: #b85c3a; color: white; padding: 10px 12px; text-align: left; font-size: 13px; }
            td { padding: 8px 12px; border-bottom: 1px solid #eee; font-size: 13px; }
            .summary { display: flex; gap: 24px; margin: 16px 0; }
            .summary-item { background: #fdf6ee; padding: 12px 20px; border-radius: 8px; }
            .summary-item h3 { margin: 0; font-size: 13px; color: #666; }
            .summary-item p { margin: 4px 0 0; font-size: 18px; font-weight: bold; }
          </style>
        </head>
        <body>${content}</body>
      </html>
    `);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
    }, 500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="text-graphite/60 mt-1">Generate and view inventory reports</p>
        </div>
        {data && (
          <div className="flex gap-2">
            <button onClick={handlePrint} className="btn-secondary inline-flex items-center gap-2 text-sm">
              <Printer className="w-4 h-4" /> Print
            </button>
          </div>
        )}
      </div>

      <div className="flex gap-1 mb-6 bg-white rounded-lg p-1 border border-gray-100 w-fit">
        <button
          onClick={() => handleTabChange('inventory')}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2
            ${activeTab === 'inventory' ? 'bg-rust text-white' : 'text-graphite/60 hover:text-rust'}`}
        >
          <Package className="w-4 h-4" /> Inventory Report
        </button>
        <button
          onClick={() => handleTabChange('movement')}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2
            ${activeTab === 'movement' ? 'bg-rust text-white' : 'text-graphite/60 hover:text-rust'}`}
        >
          <Calendar className="w-4 h-4" /> Stock Movement
        </button>
      </div>

      {activeTab === 'movement' && (
        <div className="card mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Start Date</label>
              <input type="date" value={dateRange.startDate} onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })} max={new Date().toISOString().split('T')[0]} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">End Date</label>
              <input type="date" value={dateRange.endDate} onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })} max={new Date().toISOString().split('T')[0]} className="input-field" />
            </div>
            <button onClick={fetchStockMovement} disabled={loading} className="btn-primary">
              {loading ? 'Loading...' : 'Generate Report'}
            </button>
          </div>
        </div>
      )}

      {activeTab === 'inventory' && !data && (
        <div className="text-center py-12">
          <button onClick={fetchInventory} disabled={loading} className="btn-primary inline-flex items-center gap-2">
            {loading ? 'Loading...' : 'Generate Inventory Report'}
          </button>
        </div>
      )}

      {data && (
        <div ref={reportRef} className="card">
          <h1 className="text-xl font-bold text-ink mb-1">StockHub Ltd - {activeTab === 'inventory' ? 'Inventory Report' : 'Stock Movement Report'}</h1>
          <p className="text-sm text-graphite/60 mb-4">Generated: {new Date(data.summary?.generatedAt || Date.now()).toLocaleString()}</p>

          <div className="summary flex flex-wrap gap-4 mb-6">
            {data.summary && Object.entries(data.summary).filter(([k]) => k !== 'generatedAt').map(([key, value]) => (
              <div key={key} className="bg-cream px-5 py-3 rounded-lg">
                <p className="text-xs text-graphite/60 uppercase tracking-wider">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}
                </p>
                <p className="text-lg font-bold text-ink mt-1">{typeof value === 'number' ? value.toLocaleString() : value}</p>
              </div>
            ))}
          </div>

          {activeTab === 'inventory' && data.report && (
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-3 px-4 bg-rust text-white rounded-l-lg">Code</th>
                  <th className="text-left py-3 px-4 bg-rust text-white">Name</th>
                  <th className="text-left py-3 px-4 bg-rust text-white">Category</th>
                  <th className="text-right py-3 px-4 bg-rust text-white">Qty</th>
                  <th className="text-right py-3 px-4 bg-rust text-white">Price</th>
                  <th className="text-right py-3 px-4 bg-rust text-white rounded-r-lg">Total Value</th>
                </tr>
              </thead>
              <tbody>
                {data.report.map((item) => (
                  <tr key={item.productCode} className="border-b border-gray-100 hover:bg-cream/50">
                    <td className="py-3 px-4 font-medium">{item.productCode}</td>
                    <td className="py-3 px-4">{item.productName}</td>
                    <td className="py-3 px-4"><span className="bg-rust/10 text-rust px-2 py-0.5 rounded-full text-xs font-medium">{item.category}</span></td>
                    <td className="py-3 px-4 text-right">{item.quantityInStock}</td>
                    <td className="py-3 px-4 text-right">{Number(item.unitPrice).toLocaleString()}</td>
                    <td className="py-3 px-4 text-right font-semibold">{Number(item.totalValue).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'movement' && data.transactions && (
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-3 px-4 bg-rust text-white rounded-l-lg">Date</th>
                  <th className="text-left py-3 px-4 bg-rust text-white">Type</th>
                  <th className="text-left py-3 px-4 bg-rust text-white">Product</th>
                  <th className="text-left py-3 px-4 bg-rust text-white">Warehouse</th>
                  <th className="text-right py-3 px-4 bg-rust text-white rounded-r-lg">Qty</th>
                </tr>
              </thead>
              <tbody>
                {data.transactions.map((t) => (
                  <tr key={t._id} className="border-b border-gray-100 hover:bg-cream/50">
                    <td className="py-3 px-4">{new Date(t.transactionDate).toLocaleDateString()}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${t.transactionType === 'STOCK_IN' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {t.transactionType === 'STOCK_IN' ? 'IN' : 'OUT'}
                      </span>
                    </td>
                    <td className="py-3 px-4">{t.productCode}</td>
                    <td className="py-3 px-4">{t.warehouseCode}</td>
                    <td className="py-3 px-4 text-right font-medium">{t.quantityMoved}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
