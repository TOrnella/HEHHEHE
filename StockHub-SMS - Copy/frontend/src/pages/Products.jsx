import { useState, useEffect } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../api/products';
import Modal from '../components/common/Modal';
import ConfirmModal from '../components/common/ConfirmModal';
import Pagination from '../components/common/Pagination';
import { Package, Plus, Search, Edit2, Trash2, X } from 'lucide-react';

const emptyForm = {
  productCode: '', productName: '', category: '', quantityInStock: '',
  unitPrice: '', supplierName: '', dateReceived: '',
};

export default function Products() {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchProducts = () => {
    setLoading(true);
    getProducts({ page, search, limit: 10 })
      .then((res) => {
        setProducts(res.data.products);
        setPagination(res.data.pagination);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, [page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setFormErrors({});
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setForm({
      productCode: product.productCode,
      productName: product.productName,
      category: product.category,
      quantityInStock: product.quantityInStock,
      unitPrice: product.unitPrice,
      supplierName: product.supplierName,
      dateReceived: product.dateReceived.split('T')[0],
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const errs = {};
    if (!form.productCode) errs.productCode = 'Product code is required';
    if (!form.productName || form.productName.length < 2) errs.productName = 'Name must be at least 2 characters';
    if (!form.category) errs.category = 'Category is required';
    if (form.quantityInStock === '' || Number(form.quantityInStock) < 0) errs.quantityInStock = 'Valid quantity required';
    if (form.unitPrice === '' || Number(form.unitPrice) < 0) errs.unitPrice = 'Valid price required';
    if (!form.supplierName) errs.supplierName = 'Supplier name is required';
    if (!form.dateReceived) errs.dateReceived = 'Date is required';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload = { ...form, quantityInStock: Number(form.quantityInStock), unitPrice: Number(form.unitPrice) };
      if (editing) {
        await updateProduct(editing.productCode, payload);
      } else {
        await createProduct(payload);
      }
      setModalOpen(false);
      fetchProducts();
    } catch (err) {
      setFormErrors({ api: err.response?.data?.message || 'Operation failed' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteProduct(deleteTarget.productCode);
      setDeleteTarget(null);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFormErrors({ ...formErrors, [e.target.name]: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="text-graphite/60 mt-1">Manage your product inventory</p>
        </div>
        <button onClick={openCreate} className="btn-primary inline-flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-graphite/40" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
            placeholder="Search by name, code, category..."
          />
        </div>
      </form>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-3 border-rust border-t-transparent" />
        </div>
      ) : products.length === 0 ? (
        <div className="card text-center py-12">
          <Package className="w-12 h-12 text-graphite/20 mx-auto mb-3" />
          <p className="text-graphite/60">No products found</p>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 font-medium text-ink">Code</th>
                <th className="text-left py-3 px-4 font-medium text-ink">Name</th>
                <th className="text-left py-3 px-4 font-medium text-ink">Category</th>
                <th className="text-right py-3 px-4 font-medium text-ink">Qty</th>
                <th className="text-right py-3 px-4 font-medium text-ink">Price</th>
                <th className="text-left py-3 px-4 font-medium text-ink">Supplier</th>
                <th className="text-center py-3 px-4 font-medium text-ink">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.productCode} className="border-b border-gray-50 hover:bg-cream/50 transition-colors">
                  <td className="py-3 px-4 font-medium text-ink">{p.productCode}</td>
                  <td className="py-3 px-4 text-graphite/80">{p.productName}</td>
                  <td className="py-3 px-4"><span className="bg-rust/10 text-rust px-2.5 py-0.5 rounded-full text-xs font-medium">{p.category}</span></td>
                  <td className={`py-3 px-4 text-right font-medium ${p.quantityInStock <= 10 ? 'text-red-600' : 'text-ink'}`}>{p.quantityInStock}</td>
                  <td className="py-3 px-4 text-right">{p.unitPrice.toLocaleString()}</td>
                  <td className="py-3 px-4 text-graphite/60">{p.supplierName}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-rust/5 text-graphite/40 hover:text-rust transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setDeleteTarget(p)} className="p-1.5 rounded-lg hover:bg-red-50 text-graphite/40 hover:text-red-600 transition-colors">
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

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Product' : 'Add Product'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          {formErrors.api && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{formErrors.api}</div>}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Product Code *</label>
              <input name="productCode" value={form.productCode} onChange={handleChange} className="input-field" disabled={!!editing} placeholder="e.g. PRD001" />
              {formErrors.productCode && <p className="text-red-500 text-xs mt-1">{formErrors.productCode}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Product Name *</label>
              <input name="productName" value={form.productName} onChange={handleChange} className="input-field" placeholder="Product name" />
              {formErrors.productName && <p className="text-red-500 text-xs mt-1">{formErrors.productName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Category *</label>
              <input name="category" value={form.category} onChange={handleChange} className="input-field" placeholder="e.g. Electronics" />
              {formErrors.category && <p className="text-red-500 text-xs mt-1">{formErrors.category}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Supplier *</label>
              <input name="supplierName" value={form.supplierName} onChange={handleChange} className="input-field" placeholder="Supplier name" />
              {formErrors.supplierName && <p className="text-red-500 text-xs mt-1">{formErrors.supplierName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Quantity *</label>
              <input type="number" name="quantityInStock" value={form.quantityInStock} onChange={handleChange} className="input-field" min="0" />
              {formErrors.quantityInStock && <p className="text-red-500 text-xs mt-1">{formErrors.quantityInStock}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite mb-1.5">Unit Price (RWF) *</label>
              <input type="number" name="unitPrice" value={form.unitPrice} onChange={handleChange} className="input-field" min="0" step="0.01" />
              {formErrors.unitPrice && <p className="text-red-500 text-xs mt-1">{formErrors.unitPrice}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-graphite mb-1.5">Date Received *</label>
              <input type="date" name="dateReceived" value={form.dateReceived} onChange={handleChange} max={new Date().toISOString().split('T')[0]} className="input-field" />
              {formErrors.dateReceived && <p className="text-red-500 text-xs mt-1">{formErrors.dateReceived}</p>}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary text-sm">Cancel</button>
            <button type="submit" disabled={submitting} className="btn-primary text-sm">
              {submitting ? 'Saving...' : editing ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteTarget?.productName}"? This action cannot be undone.`}
        confirmText="Delete"
      />
    </div>
  );
}
