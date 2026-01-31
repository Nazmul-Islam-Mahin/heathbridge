import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import { medicalAPI } from '../../services/api';

const NurseVitalSigns = () => {
    const [vitalSigns, setVitalSigns] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({
        patient_id: '',
        blood_pressure_systolic: '',
        blood_pressure_diastolic: '',
        heart_rate: '',
        temperature: '',
        oxygen_saturation: '',
        respiratory_rate: '',
        notes: '',
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await medicalAPI.recordVitalSigns(form);
            alert('Vital signs recorded successfully!');
            setShowModal(false);
            setForm({
                patient_id: '',
                blood_pressure_systolic: '',
                blood_pressure_diastolic: '',
                heart_rate: '',
                temperature: '',
                oxygen_saturation: '',
                respiratory_rate: '',
                notes: '',
            });
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to record vital signs');
        }
    };

    const columns = [
        {
            header: 'Patient', accessor: 'patient', render: (row) =>
                row.patient ? `${row.patient.user.first_name} ${row.patient.user.last_name}` : '-'
        },
        {
            header: 'BP', accessor: 'bp', render: (row) =>
                `${row.blood_pressure_systolic}/${row.blood_pressure_diastolic}`
        },
        { header: 'Heart Rate', accessor: 'heart_rate' },
        { header: 'Temp (°C)', accessor: 'temperature' },
        { header: 'O2 Sat (%)', accessor: 'oxygen_saturation' },
        {
            header: 'Date', accessor: 'created_at', render: (row) =>
                new Date(row.created_at).toLocaleString()
        },
    ];

    return (
        <Layout>
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Vital Signs</h1>
                    <button onClick={() => setShowModal(true)} className="btn-primary">
                        Record Vital Signs
                    </button>
                </div>

                <Table columns={columns} data={vitalSigns} loading={loading} />

                <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Record Vital Signs">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Patient ID *</label>
                            <input type="number" value={form.patient_id} onChange={(e) => setForm({ ...form, patient_id: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">BP Systolic *</label>
                                <input type="number" value={form.blood_pressure_systolic} onChange={(e) => setForm({ ...form, blood_pressure_systolic: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">BP Diastolic *</label>
                                <input type="number" value={form.blood_pressure_diastolic} onChange={(e) => setForm({ ...form, blood_pressure_diastolic: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Heart Rate (bpm) *</label>
                            <input type="number" value={form.heart_rate} onChange={(e) => setForm({ ...form, heart_rate: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C) *</label>
                            <input type="number" step="0.1" value={form.temperature} onChange={(e) => setForm({ ...form, temperature: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Oxygen Saturation (%)</label>
                            <input type="number" step="0.1" value={form.oxygen_saturation} onChange={(e) => setForm({ ...form, oxygen_saturation: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Respiratory Rate</label>
                            <input type="number" value={form.respiratory_rate} onChange={(e) => setForm({ ...form, respiratory_rate: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                            <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows="2" className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div className="flex justify-end gap-2 pt-4">
                            <button type="button" onClick={() => setShowModal(false)} className="btn-outline">Cancel</button>
                            <button type="submit" className="btn-primary">Save</button>
                        </div>
                    </form>
                </Modal>
            </div>
        </Layout>
    );
};

export default NurseVitalSigns;
