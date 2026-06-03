import { useState, useEffect } from 'react';
import { getTransactions, createTransaction, deleteTransaction } from '../api/transactions';
import { getAllWarehouses } from '../api/warehouses';
import { getProducts } from '../api/products';
import Modal from '../components/common/Modal';
import ConfirmModal from '../components/common/ConfirmModal';
import Pagination from '../components/common/Pagination';
import { ArrowLeftRight, Plus, Search, Trash2, Filter } from 'lucide-react';

const emptyForm = {
  transactionType: 'STOCK_IN', productCode: '', warehouseCode: '',
  quantityMoved: '', transactionDate: new Date().toISOString().split('T')[0],
};

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [warehouseOptions, setWarehouseOptions] = useState([]);
  const [productOptions, setProductOptions] = useState([]);

  const fetchTransactions = () => {
    setLoading(true);
    const params = { page, search, limit: 10 };
    if (typeFilter) params.type = typeFilter;
    getTransactions(params)
      .then((res) => {
        setTransactions(res.data.transactions);
        setPagination(res.data.pagination);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchTransactions(); }, [page, typeFilter]);

  const openCreate = async () => {
    setForm(emptyForm);
    setFormErrors({});
    setModalOpen(true);
    try {
      const [whRes, prRes] = await Promise.all([getAllWarehouses(), getProducts({ limit: 100 })]);
      setWarehouseOptions(whRes.data.warehouses);
      setProductOptions(prRes.data.products);
    } catch (e) {}
  };

  const validate = () => {
    const errs = {};
    if (!form.productCode) errs.productCode = 'Product is required';
    if (!form.warehouseCode) errs.warehouseCode = 'Warehouse is required';
    if (!form.quantityMoved || Number(form.quantityMoved) < 1) errs.quantityMoved = 'Quantity must be at least 1';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await createTransaction({
        ...form,
        quantityMoved: Number(form.quantityMoved),
        transactionDate: form.transactionDate || undefined,
      });
      setModalOpen(false);
      fetchTransactions();
    } catch (err) {
      setFormErrors({ api: err.response?.data?.message || 'Transaction failed' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTransaction(deleteTarget._id);
      setDeleteTarget(null);
      fetchTransactions();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="page-title">Stock Transactions</h1>
          <p className="text-graphite/60 mt-1">Record stock movement</p>
        </div>
        <button onClick={openCreate} className="btn-primary inline-flex items-center gap-2">
          <Plus className="w-4 h-4" /> New Transaction
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-graphite/40" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-10" placeholder="Search by product or warehouse..." onKeyDown={(e) => e.key === 'Enter' && (setPage(1), fetchTransactions())} />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-graphite/40" />
          <select value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }} className="input-field w-auto">
            <option value="">All Types</option>
            <option value="STOCK_IN">Stock In</option>
            <option value="STOCK_OUT">Stock Out</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-3 border-rust border-t-transparent" />
        </div>
      ) : transactions.length === 0 ? (
        <div className="card text-center py-12">
          <ArrowLeftRight className="w-12 h-12 text-graphite/20 mx-auto mb-3" />
          <p className="text-graphite/60">No transactions found</p>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-4 font-medium text-ink">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-ink">Type</th>
                  <th className="text-left py-3 px-4 font-medium text-ink">Product</th>
                  <th className="text-left py-3 px-4 font-medium text-ink">Warehouse</th>
                  <th className="text-right py-3 px-4 font-medium text-ink">Qty</th>
                  <th className="text-left py-3 px-4 font-medium text-ink">Recorded By</th>
                  <th className="text-center py-3 px-4 font-medium text-ink">Actions</th>
                </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t._id} className="border-b border-gray-50 hover:bg-cream/50 transition-colors">
                  <td className="py-3 px-4 text-graphite/80">{new Date(t.transactionDate).toLocaleDateString()}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                      ${t.transactionType === 'STOCK_IN' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {t.transactionType === 'STOCK_IN' ? 'IN' : 'OUT'}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-ink">{t.productCode}</td>
                  <td className="py-3 px-4 text-graphite/60">{t.warehouseCode}</td>
                  <td className="py-3 px-4 text-right font-medium">{t.quantityMoved}</td>
                  <td className="py-3 px-4 text-graphite/60">{t.userId?.fullName || 'N/A'}</td>
                  <td className="py-3 px-4">
                    <div className="flex justify-center">
                      <button onClick={() => setDeleteTarget(t)} className="p-1.5 rounded-lg hover:bg-red-50 text-graphite/40 hover:text-red-600 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination pagination={pagination} onPageChange={setPage} />
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="New Stock Transaction" size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          {formErrors.api && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{formErrors.api}</div>}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Transaction Type *</label>
              <select name="transactionType" value={form.transactionType} onChange={(e) => setForm({ ...form, transactionType: e.target.value })} className="input-field">
                <option value="STOCK_IN">Stock In</option>
                <option value="STOCK_OUT">Stock Out</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Date</label>
              <input type="date" name="transactionDate" value={form.transactionDate} onChange={(e) => setForm({ ...form, transactionDate: e.target.value })} max={new Date().toISOString().split('T')[0]} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Product *</label>
              <select name="productCode" value={form.productCode} onChange={(e) => setForm({ ...form, productCode: e.target.value })} className="input-field">
                <option value="">Select product</option>
                {productOptions.map((p) => <option key={p.productCode} value={p.productCode}>{p.productCode} - {p.productName}</option>)}
              </select>
              {formErrors.productCode && <p className="text-red-500 text-xs mt-1">{formErrors.productCode}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Warehouse *</label>
              <select name="warehouseCode" value={form.warehouseCode} onChange={(e) => setForm({ ...form, warehouseCode: e.target.value })} className="input-field">
                <option value="">Select warehouse</option>
                {warehouseOptions.map((w) => <option key={w.warehouseCode} value={w.warehouseCode}>{w.warehouseCode} - {w.warehouseName}</option>)}
              </select>
              {formErrors.warehouseCode && <p className="text-red-500 text-xs mt-1">{formErrors.warehouseCode}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Quantity *</label>
              <input type="number" name="quantityMoved" value={form.quantityMoved} onChange={(e) => setForm({ ...form, quantityMoved: e.target.value })} className="input-field" min="1" />
              {formErrors.quantityMoved && <p className="text-red-500 text-xs mt-1">{formErrors.quantityMoved}</p>}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary text-sm">Cancel</button>
            <button type="submit" disabled={submitting} className="btn-primary text-sm">
              {submitting ? 'Processing...' : 'Record Transaction'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Transaction"
        message="Deleting this transaction will reverse its effect on stock levels. Continue?"
        confirmText="Delete"
      />
    </div>
  );
}
