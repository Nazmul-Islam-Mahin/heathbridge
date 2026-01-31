import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Table from '../../components/common/Table';
import { staffAPI } from '../../services/api';

const LabTechAttendance = () => {
    const [todayStatus, setTodayStatus] = useState(null);
    const [attendanceHistory, setAttendanceHistory] = useState([]);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchTodayStatus();
        fetchAttendanceHistory();
    }, []);

    const fetchTodayStatus = async () => {
        try {
            const res = await staffAPI.getTodayAttendance();
            setTodayStatus(res.data);
        } catch (error) {
            console.error('Error fetching today status:', error);
        }
    };

    const fetchAttendanceHistory = async () => {
        setLoading(true);
        try {
            const start = startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
            const end = endDate || new Date().toISOString().split('T')[0];
            const res = await staffAPI.getAttendanceHistory(start, end);
            setAttendanceHistory(res.data.attendance_records || []);
        } catch (error) {
            console.error('Error fetching attendance history:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCheckIn = async () => {
        try {
            await staffAPI.checkIn();
            alert('Checked in successfully!');
            fetchTodayStatus();
        } catch (error) {
            alert(error.response?.data?.message || 'Check-in failed');
        }
    };

    const handleCheckOut = async () => {
        try {
            await staffAPI.checkOut();
            alert('Checked out successfully!');
            fetchTodayStatus();
        } catch (error) {
            alert(error.response?.data?.message || 'Check-out failed');
        }
    };

    const formatTime = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US');
    };

    const columns = [
        { header: 'Date', accessor: 'date', render: (row) => formatDate(row.date) },
        { header: 'Check In', accessor: 'check_in_time', render: (row) => formatTime(row.check_in_time) },
        { header: 'Check Out', accessor: 'check_out_time', render: (row) => formatTime(row.check_out_time) },
        {
            header: 'Status', accessor: 'status', render: (row) => (
                <span className={`px-3 py-1 rounded-full text-sm ${row.status === 'present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                    {row.status}
                </span>
            )
        },
    ];

    return (
        <Layout>
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Attendance & Leave Management</h1>
                    <div className="flex gap-2">
                        <button
                            onClick={handleCheckIn}
                            disabled={todayStatus?.check_in_time}
                            className="bg-purple text-white px-6 py-2 rounded-md hover:bg-purple-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Check In
                        </button>
                        <button
                            onClick={handleCheckOut}
                            disabled={!todayStatus?.check_in_time || todayStatus?.check_out_time}
                            className="bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Check Out
                        </button>
                    </div>
                </div>

                {/* Today's Status */}
                <div className="card mb-6">
                    <h2 className="text-xl font-semibold mb-4">Today's Status</h2>
                    <div className="bg-dark-bg text-white rounded-lg p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <div className="text-gray-400 text-sm mb-1">Checked In</div>
                                <div className="text-lg font-medium">
                                    Time: {formatTime(todayStatus?.check_in_time)}
                                </div>
                            </div>
                            <div>
                                <div className="text-gray-400 text-sm mb-1">Check Out</div>
                                <div className="text-lg font-medium">
                                    {formatTime(todayStatus?.check_out_time)}
                                </div>
                            </div>
                            <div className="flex items-center justify-end">
                                {todayStatus?.check_in_time && !todayStatus?.check_out_time && (
                                    <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                                        present
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Date Filters */}
                <div className="card mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Start Date:
                            </label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md bg-dark-bg text-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                End Date:
                            </label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md bg-dark-bg text-white"
                            />
                        </div>
                        <button
                            onClick={fetchAttendanceHistory}
                            className="btn-primary"
                        >
                            Filter
                        </button>
                    </div>
                </div>

                {/* Attendance History */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Attendance History</h2>
                    <Table columns={columns} data={attendanceHistory} loading={loading} />
                </div>
            </div>
        </Layout>
    );
};

export default LabTechAttendance;
