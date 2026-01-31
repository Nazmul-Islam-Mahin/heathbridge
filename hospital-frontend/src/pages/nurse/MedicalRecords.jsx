import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import { medicalAPI } from '../../services/api';

const NurseMedicalRecords = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [patientId, setPatientId] = useState('');

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        setLoading(true);
        try {
            const res = await medicalAPI.getMedicalRecords(patientId || null);
            setRecords(res.data.medical_records || []);
        } catch (error) {
            console.error('Error fetching medical records:', error);
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        {
            header: 'Patient', accessor: 'patient', render: (row) =>
                row.patient ? `${row.patient.user.first_name} ${row.patient.user.last_name}` : '-'
        },
        { header: 'Record Type', accessor: 'record_type' },
        { header: 'Description', accessor: 'description' },
        {
            header: 'Date', accessor: 'created_at', render: (row) =>
                new Date(row.created_at).toLocaleDateString()
        },
    ];

    return (
        <Layout>
            <div>
                <h1 className="text-3xl font-bold mb-6">Medical Records</h1>

                <div className="card mb-6">
                    <div className="flex gap-4">
                        <input
                            type="number"
                            placeholder="Patient ID (optional)"
                            value={patientId}
                            onChange={(e) => setPatientId(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-md"
                        />
                        <button onClick={fetchRecords} className="btn-primary">
                            Search
                        </button>
                    </div>
                </div>

                <Table columns={columns} data={records} loading={loading} />
            </div>
        </Layout>
    );
};

export default NurseMedicalRecords;
