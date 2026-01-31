import { useState } from 'react';
import Layout from '../../components/common/Layout';
import { inventoryAPI } from '../../services/api';

const PharmacistBilling = () => {
    const [formData, setFormData] = useState({
        patient_id: '',
        amount: '',
        purpose: '',
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await inventoryAPI.createVoucher(formData);
            alert('Voucher created successfully!');
            setFormData({
                patient_id: '',
                amount: '',
                purpose: '',
            });
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to create voucher');
        }
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Generate Voucher</h1>

                <div className="card">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Patient ID *
                            </label>
                            <input
                                type="number"
                                value={formData.patient_id}
                                onChange={(e) => setFormData({ ...formData, patient_id: e.target.value })}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-purple focus:border-purple"
                                placeholder="Enter Patient ID"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Amount ($) *
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-purple focus:border-purple"
                                placeholder="0.00"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Purpose/Description *
                            </label>
                            <textarea
                                value={formData.purpose}
                                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                                required
                                rows="3"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-purple focus:border-purple"
                                placeholder="e.g. Medicine costs for..."
                            />
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full btn-primary py-3 text-lg"
                            >
                                Generate Voucher
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
};

export default PharmacistBilling;
