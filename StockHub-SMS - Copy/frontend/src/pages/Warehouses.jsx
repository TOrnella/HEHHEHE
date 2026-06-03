import { useState, useEffect } from 'react';
import { getWarehouses, createWarehouse, updateWarehouse, deleteWarehouse } from '../api/warehouses';
import Modal from '../components/common/Modal';
import ConfirmModal from '../components/common/ConfirmModal';
import Pagination from '../components/common/Pagination';
import { Warehouse as WarehouseIcon, Plus, Search, Edit2, Trash2, MapPin } from 'lucide-react';

const emptyForm = { warehouseCode: '', warehouseName: '', warehouseLocation: '' };

export default function Warehouses() {
  const [warehouses, setWarehouses] = useState([]);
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

  const fetchWarehouses = () => {
    setLoading(true);
    getWarehouses({ page, search, limit: 10 })
      .then((res) => {
        setWarehouses(res.data.warehouses);
        setPagination(res.data.pagination);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchWarehouses(); }, [page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchWarehouses();
  };

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setFormErrors({});
    setModalOpen(true);
  };

  const openEdit = (w) => {
    setEditing(w);
    setForm({ warehouseCode: w.warehouseCode, warehouseName: w.warehouseName, warehouseLocation: w.warehouseLocation });
    setFormErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const errs = {};
    if (!form.warehouseCode) errs.warehouseCode = 'Warehouse code is required';
    if (!form.warehouseName) errs.warehouseName = 'Warehouse name is required';
    if (!form.warehouseLocation) errs.warehouseLocation = 'Location is required';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      if (editing) {
        await updateWarehouse(editing.warehouseCode, form);
      } else {
        await createWarehouse(form);
      }
      setModalOpen(false);
      fetchWarehouses();
    } catch (err) {
      setFormErrors({ api: err.response?.data?.message || 'Operation failed' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteWarehouse(deleteTarget.warehouseCode);
      setDeleteTarget(null);
      fetchWarehouses();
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
          <h1 className="page-title">Warehouses</h1>
          <p className="text-graphite/60 mt-1">Manage storage locations</p>
        </div>
        <button onClick={openCreate} className="btn-primary inline-flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Warehouse
        </button>
      </div>

      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-graphite/40" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-10" placeholder="Search warehouses..." />
        </div>
      </form>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-3 border-rust border-t-transparent" />
        </div>
      ) : warehouses.length === 0 ? (
        <div className="card text-center py-12">
          <WarehouseIcon className="w-12 h-12 text-graphite/20 mx-auto mb-3" />
          <p className="text-graphite/60">No warehouses found</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {warehouses.map((w) => (
            <div key={w.warehouseCode} className="card hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-rust/10">
                  <WarehouseIcon className="w-5 h-5 text-rust" />
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(w)} className="p-1.5 rounded-lg hover:bg-rust/5 text-graphite/40 hover:text-rust transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setDeleteTarget(w)} className="p-1.5 rounded-lg hover:bg-red-50 text-graphite/40 hover:text-red-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-ink">{w.warehouseName}</h3>
              <p className="text-sm text-graphite/60 mt-1">{w.warehouseCode}</p>
              <div className="flex items-center gap-1.5 mt-2 text-sm text-graphite/60">
                <MapPin className="w-3.5 h-3.5" />
                {w.warehouseLocation}
              </div>
            </div>
          ))}
        </div>
      )}

      <Pagination pagination={pagination} onPageChange={setPage} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Warehouse' : 'Add Warehouse'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {formErrors.api && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{formErrors.api}</div>}
          <div>
            <label className="block text-sm font-medium text-graphite mb-1.5">Warehouse Code *</label>
            <input name="warehouseCode" value={form.warehouseCode} onChange={handleChange} className="input-field" disabled={!!editing} placeholder="e.g. WH01" />
            {formErrors.warehouseCode && <p className="text-red-500 text-xs mt-1">{formErrors.warehouseCode}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-graphite mb-1.5">Warehouse Name *</label>
            <input name="warehouseName" value={form.warehouseName} onChange={handleChange} className="input-field" placeholder="Main Warehouse" />
            {formErrors.warehouseName && <p className="text-red-500 text-xs mt-1">{formErrors.warehouseName}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-graphite mb-1.5">Location *</label>
            <input name="warehouseLocation" value={form.warehouseLocation} onChange={handleChange} className="input-field" placeholder="Kigali, Rwanda" />
            {formErrors.warehouseLocation && <p className="text-red-500 text-xs mt-1">{formErrors.warehouseLocation}</p>}
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary text-sm">Cancel</button>
            <button type="submit" disabled={submitting} className="btn-primary text-sm">
              {submitting ? 'Saving...' : editing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Warehouse"
        message={`Delete "${deleteTarget?.warehouseName}"? This action cannot be undone.`}
        confirmText="Delete"
      />
    </div>
  );
}
