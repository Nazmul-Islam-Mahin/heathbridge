import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/common/Layout';
import StatCard from '../../components/common/StatCard';
import { staffAPI, medicalAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const LabTechDashboard = () => {
    const [stats, setStats] = useState({
        totalTests: 0,
        completedTests: 0,
        pendingTests: 0,
    });
    const [todayAttendance, setTodayAttendance] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [testsRes, attendanceRes] = await Promise.all([
                medicalAPI.getTestReports({}),
                staffAPI.getTodayAttendance(),
            ]);

            const tests = testsRes.data.test_reports || [];
            setStats({
                totalTests: tests.length,
                completedTests: tests.filter(t => t.status === 'completed').length,
                pendingTests: tests.filter(t => t.status === 'pending').length,
            });

            setTodayAttendance(attendanceRes.data);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatTime = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <Layout>
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Lab Technician Dashboard</h1>
                    {todayAttendance?.check_in_time && (
                        <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                            Checked In: {formatTime(todayAttendance.check_in_time)}
                        </div>
                    )}
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Tests"
                        value={stats.totalTests}
                        buttonText="View All"
                        buttonColor="purple"
                        onButtonClick={() => navigate('/lab-tech/test-reports')}
                        loading={loading}
                    />
                    <StatCard
                        title="Completed Tests"
                        value={stats.completedTests}
                        loading={loading}
                    />
                    <StatCard
                        title="Pending Tests"
                        value={stats.pendingTests}
                        loading={loading}
                    />
                    <StatCard
                        title="Today's Status"
                        value={todayAttendance?.check_in_time ? 'Present' : 'Absent'}
                        buttonText="View History"
                        buttonColor="cyan"
                        onButtonClick={() => navigate('/lab-tech/attendance')}
                        loading={loading}
                    />
                </div>

                {/* Quick Actions */}
                <div className="card">
                    <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <button
                            onClick={() => navigate('/lab-tech/test-reports')}
                            className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors"
                        >
                            Upload Test Report
                        </button>
                        <button
                            onClick={() => navigate('/lab-tech/test-reports')}
                            className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors"
                        >
                            View All Reports
                        </button>
                        <button
                            onClick={() => navigate('/lab-tech/attendance')}
                            className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors"
                        >
                            Attendance History
                        </button>
                        <button
                            onClick={() => {/* Request Leave */ }}
                            className="bg-dark-bg text-white py-3 px-4 rounded-md hover:bg-card-dark transition-colors"
                        >
                            Request Leave
                        </button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default LabTechDashboard;
