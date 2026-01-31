import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import { wardAPI } from '../../services/api';

const WardBedManagement = () => {
    const [wards, setWards] = useState([]);
    const [selectedWard, setSelectedWard] = useState(null);
    const [beds, setBeds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [selectedBed, setSelectedBed] = useState(null);
    const [patientId, setPatientId] = useState('');
    const [notes, setNotes] = useState('');

    useEffect(() => {
        fetchWards();
    }, []);

    const fetchWards = async () => {
        setLoading(true);
        try {
            const res = await wardAPI.getWards();
            setWards(res.data.wards || []);
            if (res.data.wards && res.data.wards.length > 0) {
                selectWard(res.data.wards[0]);
            }
        } catch (error) {
            console.error('Error fetching wards:', error);
        } finally {
            setLoading(false);
        }
    };

    const selectWard = async (ward) => {
        setSelectedWard(ward);
        try {
            const res = await wardAPI.getWardBeds(ward.id);
            setBeds(res.data.beds || []);
        } catch (error) {
            console.error('Error fetching beds:', error);
        }
    };

    const handleAssignBed = async (e) => {
        e.preventDefault();
        try {
            await wardAPI.assignBed(selectedBed.id, { patient_id: parseInt(patientId), notes });
            alert('Bed assigned successfully!');
            setShowAssignModal(false);
            setPatientId('');
            setNotes('');
            selectWard(selectedWard); // Refresh beds
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to assign bed');
        }
    };

    const handleDischargeBed = async (bedId) => {
        if (!confirm('Are you sure you want to discharge this patient?')) return;

        try {
            await wardAPI.dischargeBed(bedId);
            alert('Patient discharged successfully!');
            selectWard(selectedWard); // Refresh beds
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to discharge patient');
        }
    };

    const bedColumns = [
        { header: 'Bed Number', accessor: 'bed_number' },
        {
            header: 'Status', accessor: 'status', render: (row) => (
                <span className={`px-3 py-1 rounded-full text-sm ${row.status === 'available'
                        ? 'bg-green-100 text-green-800'
                        : row.status === 'occupied'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                    }`}>
                    {row.status}
                </span>
            )
        },
        {
            header: 'Patient', accessor: 'patient', render: (row) =>
                row.patient ? `${row.patient.user.first_name} ${row.patient.user.last_name}` : '-'
        },
        {
            header: 'Admission Date', accessor: 'admission_date', render: (row) =>
                row.admission_date ? new Date(row.admission_date).toLocaleDateString() : '-'
        },
        {
            header: 'Actions', accessor: 'id', render: (row) => (
                <div className="flex gap-2">
                    {row.status === 'available' && (
                        <button
                            onClick={() => {
                                setSelectedBed(row);
                                setShowAssignModal(true);
                            }}
                            className="bg-purple text-white px-3 py-1 rounded text-sm hover:bg-purple-dark"
                        >
                            Assign
                        </button>
                    )}
                    {row.status === 'occupied' && (
                        <button
                            onClick={() => handleDischargeBed(row.id)}
                            className="bg-pink-500 text-white px-3 py-1 rounded text-sm hover:bg-pink-600"
                        >
                            Discharge
                        </button>
                    )}
                </div>
            )
        },
    ];

    return (
        <Layout>
            <div>
                <h1 className="text-3xl font-bold mb-6">Bed Management</h1>

                {/* Ward Selector */}
                <div className="card mb-6">
                    <h2 className="text-xl font-semibold mb-4">Select Ward</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {wards.map((ward) => (
                            <button
                                key={ward.id}
                                onClick={() => selectWard(ward)}
                                className={`p-4 rounded-lg border-2 transition-all ${selectedWard?.id === ward.id
                                        ? 'border-purple bg-purple-50'
                                        : 'border-gray-200 hover:border-purple-light'
                                    }`}
                            >
                                <div className="font-semibold text-lg">{ward.name}</div>
                                <div className="text-sm text-gray-600 mt-1">Type: {ward.type}</div>
                                <div className="text-sm text-gray-600">
                                    Capacity: {ward.capacity} | Occupied: {ward.current_occupancy}
                                </div>
                                <div className="text-sm font-medium text-purple mt-2">
                                    Available: {ward.availability}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Beds Table */}
                {selectedWard && (
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold">
                                {selectedWard.name} - Beds
                            </h2>
                            <div className="flex gap-4 text-sm">
                                <span className="flex items-center gap-2">
                                    <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                                    Available: {beds.filter(b => b.status === 'available').length}
                                </span>
                                <span className="flex items-center gap-2">
                                    <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                                    Occupied: {beds.filter(b => b.status === 'occupied').length}
                                </span>
                            </div>
                        </div>
                        <Table columns={bedColumns} data={beds} loading={loading} />
                    </div>
                )}

                {/* Assign Bed Modal */}
                <Modal
                    isOpen={showAssignModal}
                    onClose={() => {
                        setShowAssignModal(false);
                        setPatientId('');
                        setNotes('');
                    }}
                    title={`Assign Bed: ${selectedBed?.bed_number}`}
                    size="md"
                >
                    <form onSubmit={handleAssignBed} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Patient ID *
                            </label>
                            <input
                                type="number"
                                value={patientId}
                                onChange={(e) => setPatientId(e.target.value)}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                placeholder="Enter patient ID"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Notes (Optional)
                            </label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                rows="3"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                placeholder="Any additional notes..."
                            />
                        </div>

                        <div className="flex justify-end gap-2 pt-4">
                            <button
                                type="button"
                                onClick={() => setShowAssignModal(false)}
                                className="btn-outline"
                            >
                                Cancel
                            </button>
                            <button type="submit" className="btn-primary">
                                Assign Bed
                            </button>
                        </div>
                    </form>
                </Modal>
            </div>
        </Layout>
    );
};

export default WardBedManagement;
