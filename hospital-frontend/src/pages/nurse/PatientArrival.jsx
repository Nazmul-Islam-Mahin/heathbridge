import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import { appointmentAPI, medicalAPI } from '../../services/api';

const NursePatientArrival = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const res = await appointmentAPI.getAppointments({ status: 'confirmed' });
            setAppointments(res.data.appointments || []);
        } catch (error) {
            console.error('Error fetching appointments:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleMarkArrival = async (appointmentId) => {
        try {
            await medicalAPI.updatePatientArrival(appointmentId);
            alert('Patient arrival marked successfully!');
            fetchAppointments();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to mark arrival');
        }
    };

    const columns = [
        { header: 'Appointment ID', accessor: 'id' },
        {
            header: 'Patient', accessor: 'patient', render: (row) =>
                row.patient ? `${row.patient.user.first_name} ${row.patient.user.last_name}` : '-'
        },
        {
            header: 'Doctor', accessor: 'doctor', render: (row) =>
                row.doctor ? `Dr. ${row.doctor.user.first_name} ${row.doctor.user.last_name}` : '-'
        },
        {
            header: 'Time', accessor: 'appointment_date', render: (row) =>
                new Date(row.appointment_date).toLocaleString()
        },
        {
            header: 'Action', accessor: 'id', render: (row) => (
                <button
                    onClick={() => handleMarkArrival(row.id)}
                    className="bg-purple text-white px-3 py-1 rounded text-sm hover:bg-purple-dark"
                >
                    Mark Arrived
                </button>
            )
        },
    ];

    return (
        <Layout>
            <div>
                <h1 className="text-3xl font-bold mb-6">Patient Arrival</h1>
                <Table columns={columns} data={appointments} loading={loading} />
            </div>
        </Layout>
    );
};

export default NursePatientArrival;
