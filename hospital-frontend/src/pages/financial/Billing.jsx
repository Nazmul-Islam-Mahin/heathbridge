import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import { billingAPI } from '../../services/api';

const FinancialBilling = () => {
    const [bills, setBills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [filter, setFilter] = useState('all'); // all, pending, paid

    const [formData, setFormData] = useState({
        patient_id: '',
        total_amount: '',
        due_date: '',
        description: '', // Simplified for now (single item description)
    });

    useEffect(() => {
        fetchBills();
    }, [filter]);

    const fetchBills = async () => {
        setLoading(true);
        try {
            const statusParam = filter === 'all' ? undefined : filter;
            const res = await billingAPI.getBills({ status: statusParam });
            setBills(res.data.bills || []);
        } catch (error) {
            console.error('Error fetching bills:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateBill = async (e) => {
        e.preventDefault();
        try {
            // Structure data to match backend expectation
            const billData = {
                patient_id: parseInt(formData.patient_id),
                total_amount: parseFloat(formData.total_amount),
                due_date: formData.due_date,
                items: [
                    {
                        description: formData.description,
                        unit_price: parseFloat(formData.total_amount),
                        quantity: 1,
                        type: 'service'
                    }
                ]
            };

            await billingAPI.createBill(billData);
            alert('Bill created successfully!');
            setShowCreateModal(false);
            setFormData({
                patient_id: '',
                total_amount: '',
                due_date: '',
                description: '',
            });
            fetchBills();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to create bill');
        }
    };

    const columns = [
        { header: 'Bill Number', accessor: 'bill_number' },
        { header: 'Date', accessor: 'created_at', render: (row) => new Date(row.created_at).toLocaleDateString() },
        {
            header: 'Patient', accessor: 'patient', render: (row) =>
                row.patient?.user ? `${row.patient.user.first_name} ${row.patient.user.last_name}` : `ID: ${row.patient_id}`
        },
        { header: 'Amount', accessor: 'final_amount', render: (row) => `$${row.final_amount}` },
        {
            header: 'Status', accessor: 'status', render: (row) => (
                <span className={`px-2 py-1 rounded text-xs ${row.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                    {row.status.toUpperCase()}
                </span>
            )
        },
        {
            header: 'Action', accessor: 'id', render: (row) => (
                // In a real app, we might check payment here, but for now just showing status
                row.status === 'pending' ? (
                    <button className="text-blue-600 hover:underline" onClick={() => alert('Payment is processed by patient or via Payment endpoint')}>
                        Pending Payment
                    </button>
                ) : 'Paid'
            )
        },
    ];

    return (
        <Layout>
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Billing Management</h1>
                    <button onClick={() => setShowCreateModal(true)} className="btn-primary">
                        Create Bill
                    </button>
                </div>

                <div className="card mb-6">
                    <div className="flex gap-4">
                        {['all', 'pending', 'paid'].map(status => (
                            <button
                                key={status}
                                onClick={() => setFilter(status)}
                                className={`px-4 py-2 rounded-md capitalize ${filter === status ? 'bg-purple text-white' : 'bg-gray-100'}`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <Table columns={columns} data={bills} loading={loading} />

                <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New Bill">
                    <form onSubmit={handleCreateBill} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Patient ID *</label>
                            <input
                                type="number"
                                value={formData.patient_id}
                                onChange={(e) => setFormData({ ...formData, patient_id: e.target.value })}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                            <input
                                type="text"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                placeholder="Consultation Fee, Lab Test, etc."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Total Amount ($) *</label>
                            <input
                                type="number"
                                step="0.01"
                                value={formData.total_amount}
                                onChange={(e) => setFormData({ ...formData, total_amount: e.target.value })}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
                            <input
                                type="date"
                                value={formData.due_date}
                                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            />
                        </div>

                        <div className="flex justify-end gap-2 pt-4">
                            <button type="button" onClick={() => setShowCreateModal(false)} className="btn-outline">Cancel</button>
                            <button type="submit" className="btn-primary">Create Bill</button>
                        </div>
                    </form>
                </Modal>
            </div>
        </Layout>
    );
};

export default FinancialBilling;
