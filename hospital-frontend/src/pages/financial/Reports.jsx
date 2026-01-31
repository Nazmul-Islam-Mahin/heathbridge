import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { billingAPI } from '../../services/api';

const FinancialReports = () => {
    const [reportData, setReportData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [period, setPeriod] = useState({
        start_date: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0],
        end_date: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        fetchReport();
    }, []);

    const fetchReport = async () => {
        setLoading(true);
        try {
            const res = await billingAPI.getReports(period);
            setReportData(res.data);
        } catch (error) {
            console.error('Error fetching report:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilter = (e) => {
        e.preventDefault();
        fetchReport();
    };

    if (loading && !reportData) {
        return <Layout><div className="p-8">Loading reports...</div></Layout>;
    }

    return (
        <Layout>
            <div>
                <h1 className="text-3xl font-bold mb-6">Financial Reports</h1>

                {/* Date Filter */}
                <div className="card mb-8">
                    <form onSubmit={handleFilter} className="flex gap-4 items-end">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                            <input
                                type="date"
                                value={period.start_date}
                                onChange={(e) => setPeriod({ ...period, start_date: e.target.value })}
                                className="px-4 py-2 border border-gray-300 rounded-md"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                            <input
                                type="date"
                                value={period.end_date}
                                onChange={(e) => setPeriod({ ...period, end_date: e.target.value })}
                                className="px-4 py-2 border border-gray-300 rounded-md"
                            />
                        </div>
                        <button type="submit" className="btn-primary">Generate Report</button>
                    </form>
                </div>

                {/* Key Metrics */}
                {reportData && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="card bg-purple text-white">
                            <h3 className="text-lg opacity-90">Total Revenue</h3>
                            <p className="text-4xl font-bold mt-2">${reportData.total_revenue?.toLocaleString()}</p>
                        </div>
                        <div className="card bg-pink-500 text-white">
                            <h3 className="text-lg opacity-90">Total Expenses</h3>
                            <p className="text-4xl font-bold mt-2">${reportData.total_expenses?.toLocaleString()}</p>
                        </div>
                        <div className="card bg-cyan text-white">
                            <h3 className="text-lg opacity-90">Net Profit</h3>
                            <p className="text-4xl font-bold mt-2">${reportData.net_profit?.toLocaleString()}</p>
                        </div>
                    </div>
                )}

                {/* Department Expenses */}
                {reportData && (
                    <div className="card">
                        <h2 className="text-xl font-bold mb-4">Department Expenses</h2>
                        {reportData.department_expenses?.length > 0 ? (
                            <div className="space-y-4">
                                {reportData.department_expenses.map((dept, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <span className="font-medium text-gray-700 capitalize">{dept.department || 'General'}</span>
                                        <span className="font-bold text-gray-900">${dept.total?.toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">No expenses recorded for this period.</p>
                        )}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default FinancialReports;
