import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import { medicalAPI } from '../../services/api';

const LabTechTestReports = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [formData, setFormData] = useState({
        patient_id: '',
        appointment_id: '',
        test_name: '',
        test_type: 'blood',
        result: '',
        normal_range: '',
        units: '',
        notes: '',
    });

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        setLoading(true);
        try {
            const res = await medicalAPI.getTestReports({});
            setReports(res.data.test_reports || []);
        } catch (error) {
            console.error('Error fetching reports:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        try {
            await medicalAPI.uploadTestReport(formData);
            alert('Test report uploaded successfully!');
            setShowUploadModal(false);
            setFormData({
                patient_id: '',
                appointment_id: '',
                test_name: '',
                test_type: 'blood',
                result: '',
                normal_range: '',
                units: '',
                notes: '',
            });
            fetchReports();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to upload report');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const columns = [
        { header: 'Test Name', accessor: 'test_name' },
        { header: 'Test Type', accessor: 'test_type' },
        {
            header: 'Patient', accessor: 'patient', render: (row) =>
                row.patient ? `${row.patient.user.first_name} ${row.patient.user.last_name}` : '-'
        },
        { header: 'Result', accessor: 'result' },
        { header: 'Normal Range', accessor: 'normal_range' },
        {
            header: 'Status', accessor: 'status', render: (row) => (
                <span className={`px-3 py-1 rounded-full text-sm ${row.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                    {row.status}
                </span>
            )
        },
        {
            header: 'Date', accessor: 'created_at', render: (row) =>
                new Date(row.created_at).toLocaleDateString()
        },
    ];

    return (
        <Layout>
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Test Reports</h1>
                    <button
                        onClick={() => setShowUploadModal(true)}
                        className="btn-primary"
                    >
                        Upload Test Report
                    </button>
                </div>

                <Table columns={columns} data={reports} loading={loading} />

                <Modal
                    isOpen={showUploadModal}
                    onClose={() => setShowUploadModal(false)}
                    title="Upload Test Report"
                >
                    <form onSubmit={handleUpload} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Patient ID *
                            </label>
                            <input
                                type="number"
                                name="patient_id"
                                value={formData.patient_id}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Appointment ID (optional)
                            </label>
                            <input
                                type="number"
                                name="appointment_id"
                                value={formData.appointment_id}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Test Name *
                            </label>
                            <input
                                type="text"
                                name="test_name"
                                value={formData.test_name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Test Type *
                            </label>
                            <select
                                name="test_type"
                                value={formData.test_type}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            >
                                <option value="blood">Blood</option>
                                <option value="urine">Urine</option>
                                <option value="xray">X-Ray</option>
                                <option value="mri">MRI</option>
                                <option value="ct_scan">CT Scan</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Result *
                            </label>
                            <input
                                type="text"
                                name="result"
                                value={formData.result}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Normal Range
                            </label>
                            <input
                                type="text"
                                name="normal_range"
                                value={formData.normal_range}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                placeholder="e.g., 120-140"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Units
                            </label>
                            <input
                                type="text"
                                name="units"
                                value={formData.units}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                placeholder="e.g., mg/dL"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Notes
                            </label>
                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                rows="3"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            />
                        </div>

                        <div className="flex justify-end gap-2 pt-4">
                            <button
                                type="button"
                                onClick={() => setShowUploadModal(false)}
                                className="btn-outline"
                            >
                                Cancel
                            </button>
                            <button type="submit" className="btn-primary">
                                Upload Report
                            </button>
                        </div>
                    </form>
                </Modal>
            </div>
        </Layout>
    );
};

export default LabTechTestReports;
