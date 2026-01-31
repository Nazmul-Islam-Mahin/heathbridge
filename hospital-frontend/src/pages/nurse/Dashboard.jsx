import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/common/Layout';
import StatCard from '../../components/common/StatCard';
import { appointmentAPI, staffAPI } from '../../services/api';

const NurseDashboard = () => {
    const [stats, setStats] = useState({
        totalPatients: 0,
        upcomingAppointments: 0,
    });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const appointmentsRes = await appointmentAPI.getAppointments({});
            setStats({
                upcomingAppointments: appointmentsRes.data.appointments?.length || 0,
                totalPatients: 0,
            });
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div>
                <h1 className="text-3xl font-bold mb-6">Nurse Dashboard</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard
                        title="Upcoming Appointments"
                        value={stats.upcomingAppointments}
                        loading={loading}
                    />
                    <StatCard
                        title="Patients Today"
                        value={stats.totalPatients}
                        loading={loading}
                    />
                    <StatCard
                        title="Quick Access"
                        value="Vital Signs"
                        buttonText="Record"
                        onButtonClick={() => navigate('/nurse/vital-signs')}
                    />
                </div>

                <div className="card">
                    <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <button onClick={() => navigate('/nurse/medical-records')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">
                            Medical Records
                        </button>
                        <button onClick={() => navigate('/nurse/patient-arrival')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">
                            Patient Arrival
                        </button>
                        <button onClick={() => navigate('/nurse/vital-signs')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">
                            Record Vital Signs
                        </button>
                        <button onClick={() => navigate('/nurse/attendance')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">
                            Attendance
                        </button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default NurseDashboard;
