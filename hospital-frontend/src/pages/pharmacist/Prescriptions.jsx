import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import { inventoryAPI } from '../../services/api';

const PharmacistPrescriptions = () => {
    const [prescriptions, setPrescriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('pending'); // pending, dispensed, all

    useEffect(() => {
        fetchPrescriptions();
    }, [filter]);

    const fetchPrescriptions = async () => {
        setLoading(true);
        try {
            // Pass 'status' only if it's not 'all'
            const statusParam = filter === 'all' ? undefined : filter;
            const res = await inventoryAPI.getPrescriptions({ status: statusParam });
            setPrescriptions(res.data.prescriptions || []);
        } catch (error) {
            console.error('Error fetching prescriptions:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDispense = async (id) => {
        if (!confirm('Are you sure you want to dispense this prescription?')) return;

        try {
            await inventoryAPI.dispensePrescription(id);
            alert('Prescription dispensed successfully!');
            fetchPrescriptions(); // Refresh list
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to dispense prescription');
        }
    };

    const columns = [
        { header: 'Date', accessor: 'created_at', render: (row) => new Date(row.created_at).toLocaleDateString() },
        {
            header: 'Patient', accessor: 'patient', render: (row) =>
                row.appointment?.patient?.user ?
                    `${row.appointment.patient.user.first_name} ${row.appointment.patient.user.last_name}` : 'Unknown'
        },
        {
            header: 'Doctor', accessor: 'doctor', render: (row) =>
                row.doctor?.user ? `Dr. ${row.doctor.user.last_name}` : 'Unknown'
        },
        { header: 'Medicine', accessor: 'medicine_name' },
        { header: 'Dosage', accessor: 'dosage' },
        {
            header: 'Status', accessor: 'is_dispensed', render: (row) => (
                <span className={`px-2 py-1 rounded text-xs ${row.is_dispensed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {row.is_dispensed ? 'Dispensed' : 'Pending'}
                </span>
            )
        },
        {
            header: 'Actions', accessor: 'id', render: (row) => (
                !row.is_dispensed && (
                    <button
                        onClick={() => handleDispense(row.id)}
                        className="bg-purple text-white px-3 py-1 rounded text-sm hover:bg-purple-dark"
                    >
                        Dispense
                    </button>
                )
            )
        },
    ];

    return (
        <Layout>
            <div>
                <h1 className="text-3xl font-bold mb-6">Prescription Management</h1>

                <div className="card mb-6">
                    <div className="flex gap-4">
                        <button
                            onClick={() => setFilter('pending')}
                            className={`px-4 py-2 rounded-md ${filter === 'pending' ? 'bg-purple text-white' : 'bg-gray-100'}`}
                        >
                            Pending
                        </button>
                        <button
                            onClick={() => setFilter('dispensed')}
                            className={`px-4 py-2 rounded-md ${filter === 'dispensed' ? 'bg-purple text-white' : 'bg-gray-100'}`}
                        >
                            Dispensed
                        </button>
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-4 py-2 rounded-md ${filter === 'all' ? 'bg-purple text-white' : 'bg-gray-100'}`}
                        >
                            All
                        </button>
                    </div>
                </div>

                <Table columns={columns} data={prescriptions} loading={loading} />
            </div>
        </Layout>
    );
};

export default PharmacistPrescriptions;
