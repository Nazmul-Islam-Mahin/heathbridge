import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/common/Layout';
import StatCard from '../../components/common/StatCard';
import { billingAPI } from '../../services/api';

const FinancialDashboard = () => {
    const [stats, setStats] = useState({ pendingBills: 0, revenue: 0 });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const billsRes = await billingAPI.getBills({ status: 'pending' });
            setStats({
                pendingBills: billsRes.data.bills?.length || 0,
                revenue: 0,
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
                <h1 className="text-3xl font-bold mb-6">Financial Manager Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard title="Pending Bills" value={stats.pendingBills} loading={loading} buttonText="View" onButtonClick={() => navigate('/financial/billing')} />
                    <StatCard title="Revenue (Today)" value={`$${stats.revenue}`} loading={loading} />
                    <StatCard title="Reports" value="Generate" buttonText="View Reports" onButtonClick={() => navigate('/financial/reports')} />
                </div>
                <div className="card">
                    <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button onClick={() => navigate('/financial/billing')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">Billing Management</button>
                        <button onClick={() => navigate('/financial/reports')} className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors">Financial Reports</button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default FinancialDashboard;
