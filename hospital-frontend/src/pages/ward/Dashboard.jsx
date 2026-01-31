import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/common/Layout';
import StatCard from '../../components/common/StatCard';
import { wardAPI } from '../../services/api';

const WardDashboard = () => {
    const [stats, setStats] = useState({ totalBeds: 0, occupied: 0, available: 0 });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const wardsRes = await wardAPI.getWards();
            const wards = wardsRes.data.wards || [];
            const total = wards.reduce((sum, w) => sum + (w.total_beds || 0), 0);
            const occupied = wards.reduce((sum, w) => sum + (w.occupied_beds || 0), 0);
            setStats({ totalBeds: total, occupied, available: total - occupied });
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div>
                <h1 className="text-3xl font-bold mb-6">Ward Manager Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard title="Total Beds" value={stats.totalBeds} loading={loading} />
                    <StatCard title="Occupied Beds" value={stats.occupied} loading={loading} />
                    <StatCard title="Available Beds" value={stats.available} loading={loading} buttonText="View" onButtonClick={() => navigate('/ward/bed-management')} />
                </div>
                <div className="card">
                    <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button onClick={() => navigate('/ward/bed-management')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">Manage Beds</button>
                        <button onClick={() => navigate('/ward/admissions')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">Patient Admissions</button>
                        <button onClick={() => navigate('/ward/discharges')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">Patient Discharges</button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default WardDashboard;
