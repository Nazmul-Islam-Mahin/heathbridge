import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import { wardAPI } from '../../services/api';

const WardDischarges = () => {
    const [wards, setWards] = useState([]);
    const [occupiedBeds, setOccupiedBeds] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOccupiedBeds();
    }, []);

    const fetchOccupiedBeds = async () => {
        setLoading(true);
        try {
            const wardsRes = await wardAPI.getWards();
            setWards(wardsRes.data.wards || []);

            // Fetch all occupied beds from all wards
            const bedsPromises = (wardsRes.data.wards || []).map(ward =>
                wardAPI.getWardBeds(ward.id, { status: 'occupied' })
            );

            const bedsResults = await Promise.all(bedsPromises);
            const allBeds = bedsResults.flatMap(res => res.data.beds || []);
            setOccupiedBeds(allBeds);
        } catch (error) {
            console.error('Error fetching occupied beds:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDischarge = async (bedId) => {
        if (!confirm('Are you sure you want to discharge this patient?')) return;

        try {
            await wardAPI.dischargeBed(bedId);
            alert('Patient discharged successfully!');
            fetchOccupiedBeds();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to discharge patient');
        }
    };

    const columns = [
        { header: 'Bed Number', accessor: 'bed_number' },
        { header: 'Ward', accessor: 'ward', render: (row) => row.ward?.name || '-' },
        {
            header: 'Patient', accessor: 'patient', render: (row) =>
                row.patient ? `${row.patient.user.first_name} ${row.patient.user.last_name}` : '-'
        },
        {
            header: 'Admission Date', accessor: 'admission_date', render: (row) =>
                row.admission_date ? new Date(row.admission_date).toLocaleDateString() : '-'
        },
        {
            header: 'Days Admitted', accessor: 'admission_date', render: (row) => {
                if (!row.admission_date) return '-';
                const days = Math.floor((new Date() - new Date(row.admission_date)) / (1000 * 60 * 60 * 24));
                return `${days} day(s)`;
            }
        },
        {
            header: 'Actions', accessor: 'id', render: (row) => (
                <button
                    onClick={() => handleDischarge(row.id)}
                    className="bg-pink-500 text-white px-3 py-1 rounded text-sm hover:bg-pink-600"
                >
                    Discharge
                </button>
            )
        },
    ];

    return (
        <Layout>
            <div>
                <h1 className="text-3xl font-bold mb-6">Patient Discharges</h1>

                <div className="card mb-6">
                    <div className="text-sm text-gray-600">
                        Total Admitted Patients: {occupiedBeds.length}
                    </div>
                </div>

                <Table columns={columns} data={occupiedBeds} loading={loading} />
            </div>
        </Layout>
    );
};

export default WardDischarges;
