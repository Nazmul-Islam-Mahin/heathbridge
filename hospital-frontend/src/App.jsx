import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';

// Auth pages
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';

// Lab Technician
import LabTechDashboard from './pages/lab-tech/Dashboard';
import LabTechAttendance from './pages/lab-tech/Attendance';
import LabTechTestReports from './pages/lab-tech/TestReports';

// Nurse
import NurseDashboard from './pages/nurse/Dashboard';
import NurseAttendance from './pages/nurse/Attendance';
import NurseMedicalRecords from './pages/nurse/MedicalRecords';
import NursePatientArrival from './pages/nurse/PatientArrival';
import NurseVitalSigns from './pages/nurse/VitalSigns';

// Pharmacist
import PharmacistDashboard from './pages/pharmacist/Dashboard';
import PharmacistInventory from './pages/pharmacist/Inventory';
import PharmacistPrescriptions from './pages/pharmacist/Prescriptions';
import PharmacistBilling from './pages/pharmacist/Billing';

// Ward Manager
import WardDashboard from './pages/ward/Dashboard';
import WardBedManagement from './pages/ward/BedManagement';
import WardAdmissions from './pages/ward/Admissions';
import WardDischarges from './pages/ward/Discharges';

// Financial Manager
import FinancialDashboard from './pages/financial/Dashboard';
import FinancialBilling from './pages/financial/Billing';
import FinancialReports from './pages/financial/Reports';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/unauthorized" element={<Unauthorized />} />

                    {/* Lab Technician routes */}
                    <Route
                        path="/lab-tech/dashboard"
                        element={
                            <ProtectedRoute roles={['lab_technician']}>
                                <LabTechDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/lab-tech/attendance"
                        element={
                            <ProtectedRoute roles={['lab_technician']}>
                                <LabTechAttendance />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/lab-tech/test-reports"
                        element={
                            <ProtectedRoute roles={['lab_technician']}>
                                <LabTechTestReports />
                            </ProtectedRoute>
                        }
                    />

                    {/* Nurse routes */}
                    <Route
                        path="/nurse/dashboard"
                        element={
                            <ProtectedRoute roles={['nurse']}>
                                <NurseDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/nurse/attendance"
                        element={
                            <ProtectedRoute roles={['nurse']}>
                                <NurseAttendance />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/nurse/medical-records"
                        element={
                            <ProtectedRoute roles={['nurse']}>
                                <NurseMedicalRecords />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/nurse/patient-arrival"
                        element={
                            <ProtectedRoute roles={['nurse']}>
                                <NursePatientArrival />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/nurse/vital-signs"
                        element={
                            <ProtectedRoute roles={['nurse']}>
                                <NurseVitalSigns />
                            </ProtectedRoute>
                        }
                    />

                    {/* Pharmacist routes */}
                    <Route
                        path="/pharmacist/dashboard"
                        element={
                            <ProtectedRoute roles={['pharmacist']}>
                                <PharmacistDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/pharmacist/inventory"
                        element={
                            <ProtectedRoute roles={['pharmacist']}>
                                <PharmacistInventory />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/pharmacist/prescriptions"
                        element={
                            <ProtectedRoute roles={['pharmacist']}>
                                <PharmacistPrescriptions />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/pharmacist/billing"
                        element={
                            <ProtectedRoute roles={['pharmacist']}>
                                <PharmacistBilling />
                            </ProtectedRoute>
                        }
                    />

                    {/* Ward Manager routes */}
                    <Route
                        path="/ward/dashboard"
                        element={
                            <ProtectedRoute roles={['ward_manager']}>
                                <WardDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/ward/bed-management"
                        element={
                            <ProtectedRoute roles={['ward_manager']}>
                                <WardBedManagement />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/ward/admissions"
                        element={
                            <ProtectedRoute roles={['ward_manager']}>
                                <WardAdmissions />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/ward/discharges"
                        element={
                            <ProtectedRoute roles={['ward_manager']}>
                                <WardDischarges />
                            </ProtectedRoute>
                        }
                    />

                    {/* Financial Manager routes */}
                    <Route
                        path="/financial/dashboard"
                        element={
                            <ProtectedRoute roles={['financial_manager']}>
                                <FinancialDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/financial/billing"
                        element={
                            <ProtectedRoute roles={['financial_manager']}>
                                <FinancialBilling />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/financial/reports"
                        element={
                            <ProtectedRoute roles={['financial_manager']}>
                                <FinancialReports />
                            </ProtectedRoute>
                        }
                    />

                    {/* Default redirect */}
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
