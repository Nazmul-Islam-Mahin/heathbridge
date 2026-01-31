import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/common/Layout';
import StatCard from '../../components/common/StatCard';
import { inventoryAPI } from '../../services/api';

const PharmacistDashboard = () => {
    const [stats, setStats] = useState({ totalMedicines: 0, lowStock: 0 });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [medicinesRes, alertsRes] = await Promise.all([
                inventoryAPI.getMedicines({}),
                inventoryAPI.getStockAlerts(),
            ]);
            setStats({
                totalMedicines: medicinesRes.data.medicines?.length || 0,
                lowStock: alertsRes.data.stock_alerts?.length || 0,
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
                <h1 className="text-3xl font-bold mb-6">Pharmacist Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard title="Total Medicines" value={stats.totalMedicines} loading={loading} buttonText="View Inventory" onButtonClick={() => navigate('/pharmacist/inventory')} />
                    <StatCard title="Low Stock Alerts" value={stats.lowStock} loading={loading} />
                    <StatCard title="Prescriptions" value="Pending" buttonText="View" onButtonClick={() => navigate('/pharmacist/prescriptions')} />
                </div>
                <div className="card">
                    <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button onClick={() => navigate('/pharmacist/inventory')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">Manage Inventory</button>
                        <button onClick={() => navigate('/pharmacist/prescriptions')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">Dispense Prescriptions</button>
                        <button onClick={() => navigate('/pharmacist/billing')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">Billing</button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default PharmacistDashboard;
