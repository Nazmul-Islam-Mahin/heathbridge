import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import { wardAPI, appointmentAPI } from '../../services/api';

const WardAdmissions = () => {
    const [appointments, setAppointments] = useState([]);
    const [availableBeds, setAvailableBeds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAdmitModal, setShowAdmitModal] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [selectedBedId, setSelectedBedId] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [apptRes, bedsRes] = await Promise.all([
                appointmentAPI.getAppointments({ status: 'confirmed' }),
                wardAPI.getAvailableBeds()
            ]);
            setAppointments(apptRes.data.appointments || []);
            setAvailableBeds(bedsRes.data.available_beds || []);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAdmit = async (e) => {
        e.preventDefault();
        try {
            await wardAPI.assignBed(parseInt(selectedBedId), {
                patient_id: selectedAppointment.patient.id,
                notes: `Admitted from appointment ${selectedAppointment.id}`
            });
            alert('Patient admitted successfully!');
            setShowAdmitModal(false);
            setSelectedBedId('');
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to admit patient');
        }
    };

    const columns = [
        {
            header: 'Patient', accessor: 'patient', render: (row) =>
                row.patient ? `${row.patient.user.first_name} ${row.patient.user.last_name}` : '-'
        },
        {
            header: 'Doctor', accessor: 'doctor', render: (row) =>
                row.doctor ? `Dr. ${row.doctor.user.first_name} ${row.doctor.user.last_name}` : '-'
        },
        {
            header: 'Appointment Date', accessor: 'appointment_date', render: (row) =>
                new Date(row.appointment_date).toLocaleString()
        },
        { header: 'Status', accessor: 'status' },
        {
            header: 'Actions', accessor: 'id', render: (row) => (
                <button
                    onClick={() => {
                        setSelectedAppointment(row);
                        setShowAdmitModal(true);
                    }}
                    className="bg-purple text-white px-3 py-1 rounded text-sm hover:bg-purple-dark"
                >
                    Admit to Ward
                </button>
            )
        },
    ];

    return (
        <Layout>
            <div>
                <h1 className="text-3xl font-bold mb-6">Patient Admissions</h1>

                <div className="card mb-6">
                    <div className="text-sm text-gray-600">
                        Total Appointments: {appointments.length} | Available Beds: {availableBeds.length}
                    </div>
                </div>

                <Table columns={columns} data={appointments} loading={loading} />

                <Modal
                    isOpen={showAdmitModal}
                    onClose={() => {
                        setShowAdmitModal(false);
                        setSelectedBedId('');
                    }}
                    title="Admit Patient to Ward"
                >
                    <form onSubmit={handleAdmit} className="space-y-4">
                        <div>
                            <div className="text-sm text-gray-700 mb-4">
                                <strong>Patient:</strong> {selectedAppointment?.patient?.user.first_name} {selectedAppointment?.patient?.user.last_name}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Select Bed *
                            </label>
                            <select
                                value={selectedBedId}
                                onChange={(e) => setSelectedBedId(e.target.value)}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            >
                                <option value="">-- Select Bed --</option>
                                {availableBeds.map((bed) => (
                                    <option key={bed.id} value={bed.id}>
                                        {bed.bed_number} ({bed.ward?.name})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex justify-end gap-2 pt-4">
                            <button type="button" onClick={() => setShowAdmitModal(false)} className="btn-outline">
                                Cancel
                            </button>
                            <button type="submit" className="btn-primary">
                                Admit Patient
                            </button>
                        </div>
                    </form>
                </Modal>
            </div>
        </Layout>
    );
};

export default WardAdmissions;
