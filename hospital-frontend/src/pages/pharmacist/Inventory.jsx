import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import { inventoryAPI } from '../../services/api';

const PharmacistInventory = () => {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showStockModal, setShowStockModal] = useState(false);
    const [selectedMedicine, setSelectedMedicine] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [showLowStock, setShowLowStock] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        generic_name: '',
        category: 'tablet',
        manufacturer: '',
        batch_number: '',
        expiry_date: '',
        unit_price: '',
        initial_stock: '',
        minimum_stock: '10',
        prescription_required: true,
        description: '',
    });

    const [stockUpdate, setStockUpdate] = useState({
        operation: 'add',
        quantity: '',
    });

    useEffect(() => {
        fetchMedicines();
    }, [searchTerm, showLowStock]);

    const fetchMedicines = async () => {
        setLoading(true);
        try {
            const res = await inventoryAPI.getMedicines({
                search: searchTerm,
                low_stock: showLowStock
            });
            setMedicines(res.data.medicines || []);
        } catch (error) {
            console.error('Error fetching medicines:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddMedicine = async (e) => {
        e.preventDefault();
        try {
            await inventoryAPI.addMedicine(formData);
            alert('Medicine added successfully!');
            setShowAddModal(false);
            setFormData({
                name: '',
                generic_name: '',
                category: 'tablet',
                manufacturer: '',
                batch_number: '',
                expiry_date: '',
                unit_price: '',
                initial_stock: '',
                minimum_stock: '10',
                prescription_required: true,
                description: '',
            });
            fetchMedicines();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to add medicine');
        }
    };

    const handleUpdateStock = async (e) => {
        e.preventDefault();
        try {
            await inventoryAPI.updateStock(selectedMedicine.id, stockUpdate);
            alert('Stock updated successfully!');
            setShowStockModal(false);
            setStockUpdate({ operation: 'add', quantity: '' });
            fetchMedicines();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to update stock');
        }
    };

    const columns = [
        { header: 'Name', accessor: 'name' },
        { header: 'Generic Name', accessor: 'generic_name' },
        { header: 'Category', accessor: 'category' },
        {
            header: 'Stock', accessor: 'inventory', render: (row) => {
                const stock = row.inventory?.current_stock || 0;
                const minStock = row.inventory?.minimum_stock || 0;
                const isLow = stock <= minStock;
                return (
                    <span className={isLow ? 'text-red-600 font-semibold' : ''}>
                        {stock} {isLow && '⚠️'}
                    </span>
                );
            }
        },
        { header: 'Unit Price', accessor: 'unit_price', render: (row) => `$${row.unit_price}` },
        {
            header: 'Expiry Date', accessor: 'expiry_date', render: (row) =>
                new Date(row.expiry_date).toLocaleDateString()
        },
        {
            header: 'Actions', accessor: 'id', render: (row) => (
                <button
                    onClick={() => {
                        setSelectedMedicine(row);
                        setShowStockModal(true);
                    }}
                    className="bg-purple text-white px-3 py-1 rounded text-sm hover:bg-purple-dark"
                >
                    Update Stock
                </button>
            )
        },
    ];

    return (
        <Layout>
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Medicine Inventory</h1>
                    <button onClick={() => setShowAddModal(true)} className="btn-primary">
                        Add Medicine
                    </button>
                </div>

                {/* Filters */}
                <div className="card mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input
                            type="text"
                            placeholder="Search medicines..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-md"
                        />
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={showLowStock}
                                onChange={(e) => setShowLowStock(e.target.checked)}
                                className="w-4 h-4"
                            />
                            <span>Show Low Stock Only</span>
                        </label>
                    </div>
                </div>

                <Table columns={columns} data={medicines} loading={loading} />

                {/* Add Medicine Modal */}
                <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Medicine" size="lg">
                    <form onSubmit={handleAddMedicine} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Medicine Name *</label>
                                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Generic Name</label>
                                <input type="text" value={formData.generic_name} onChange={(e) => setFormData({ ...formData, generic_name: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-md">
                                    <option value="tablet">Tablet</option>
                                    <option value="syrup">Syrup</option>
                                    <option value="injection">Injection</option>
                                    <option value="capsule">Capsule</option>
                                    <option value="ointment">Ointment</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Manufacturer</label>
                                <input type="text" value={formData.manufacturer} onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Batch Number</label>
                                <input type="text" value={formData.batch_number} onChange={(e) => setFormData({ ...formData, batch_number: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date *</label>
                                <input type="date" value={formData.expiry_date} onChange={(e) => setFormData({ ...formData, expiry_date: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Unit Price *</label>
                                <input type="number" step="0.01" value={formData.unit_price} onChange={(e) => setFormData({ ...formData, unit_price: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Initial Stock</label>
                                <input type="number" value={formData.initial_stock} onChange={(e) => setFormData({ ...formData, initial_stock: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Stock</label>
                                <input type="number" value={formData.minimum_stock} onChange={(e) => setFormData({ ...formData, minimum_stock: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                            </div>
                        </div>
                        <div className="flex justify-end gap-2 pt-4">
                            <button type="button" onClick={() => setShowAddModal(false)} className="btn-outline">Cancel</button>
                            <button type="submit" className="btn-primary">Add Medicine</button>
                        </div>
                    </form>
                </Modal>

                {/* Update Stock Modal */}
                <Modal isOpen={showStockModal} onClose={() => setShowStockModal(false)} title={`Update Stock: ${selectedMedicine?.name}`}>
                    <form onSubmit={handleUpdateStock} className="space-y-4">
                        <div>
                            <div className="text-sm text-gray-600 mb-4">
                                Current Stock: <strong>{selectedMedicine?.inventory?.current_stock || 0}</strong>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Operation *</label>
                            <select value={stockUpdate.operation} onChange={(e) => setStockUpdate({ ...stockUpdate, operation: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md">
                                <option value="add">Add Stock</option>
                                <option value="remove">Remove Stock</option>
                                <option value="set">Set Stock</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
                            <input type="number" value={stockUpdate.quantity} onChange={(e) => setStockUpdate({ ...stockUpdate, quantity: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div className="flex justify-end gap-2 pt-4">
                            <button type="button" onClick={() => setShowStockModal(false)} className="btn-outline">Cancel</button>
                            <button type="submit" className="btn-primary">Update</button>
                        </div>
                    </form>
                </Modal>
            </div>
        </Layout>
    );
};

export default PharmacistInventory;
