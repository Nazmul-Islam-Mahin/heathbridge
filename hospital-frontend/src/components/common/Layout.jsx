import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    ClipboardCheck,
    FileText,
    LogOut,
    Package,
    Stethoscope,
    UserCheck,
    Activity,
    Bed,
    DollarSign,
    Receipt
} from 'lucide-react';

const Layout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const getNavigationItems = () => {
        const role = user?.role;

        const navItems = {
            lab_technician: [
                { path: '/lab-tech/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { path: '/lab-tech/attendance', label: 'Attendance', icon: ClipboardCheck },
                { path: '/lab-tech/test-reports', label: 'Test Reports', icon: FileText },
            ],
            nurse: [
                { path: '/nurse/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { path: '/nurse/attendance', label: 'Attendance', icon: ClipboardCheck },
                { path: '/nurse/medical-records', label: 'Medical Records', icon: FileText },
                { path: '/nurse/patient-arrival', label: 'Patient Arrival', icon: UserCheck },
                { path: '/nurse/vital-signs', label: 'Vital Signs', icon: Activity },
            ],
            pharmacist: [
                { path: '/pharmacist/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { path: '/pharmacist/inventory', label: 'Medicine Inventory', icon: Package },
                { path: '/pharmacist/prescriptions', label: 'Prescriptions', icon: Stethoscope },
                { path: '/pharmacist/billing', label: 'Billing', icon: Receipt },
            ],
            ward_manager: [
                { path: '/ward/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { path: '/ward/bed-management', label: 'Manage Beds', icon: Bed },
                { path: '/ward/admissions', label: 'Patient Admissions', icon: UserCheck },
                { path: '/ward/discharges', label: 'Patient Discharges', icon: LogOut },
            ],
            financial_manager: [
                { path: '/financial/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { path: '/financial/billing', label: 'Billing', icon: Receipt },
                { path: '/financial/reports', label: 'Financial Reports', icon: DollarSign },
            ],
        };

        return navItems[role] || [];
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = getNavigationItems();

    // Get user display name
    const userName = user?.first_name && user?.last_name
        ? `${user.first_name} ${user.last_name}`
        : user?.email || 'User';

    const roleDisplay = user?.role?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || '';

    return (
        <div className="flex h-screen bg-light-bg">
            {/* Sidebar */}
            <aside className="w-64 bg-dark-bg text-white flex flex-col">
                {/* Logo */}
                <div className="p-6 border-b border-gray-700">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple p-2 rounded-lg">
                            <Stethoscope className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold">MediCare Hospital</h1>
                            <p className="text-xs text-gray-400">Compassion · Care · Excellence</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    isActive ? 'sidebar-link-active' : 'sidebar-link'
                                }
                            >
                                <Icon className="w-5 h-5" />
                                <span>{item.label}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 px-6 py-4">
                    <div className="flex items-center justify-end gap-4">
                        <div className="text-right">
                            <div className="text-sm font-medium">{userName}</div>
                            <div className="text-xs text-gray-500">{roleDisplay}</div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors flex items-center gap-2"
                        >
                            <LogOut className="w-4 h-4" />
                            Logout
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
