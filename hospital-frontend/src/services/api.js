import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor to handle 401 errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth endpoints
export const authAPI = {
    login: (email, password) => api.post('/auth/login', { email, password }),
    register: (userData) => api.post('/auth/register', userData),
    getProfile: () => api.get('/auth/profile'),
    updateProfile: (data) => api.put('/auth/profile', data),
};

// Staff endpoints (Attendance & Leave)
export const staffAPI = {
    checkIn: () => api.post('/staff/attendance/check-in'),
    checkOut: () => api.post('/staff/attendance/check-out'),
    getAttendanceHistory: (startDate, endDate) =>
        api.get(`/staff/attendance/history?start_date=${startDate}&end_date=${endDate}`),
    getTodayAttendance: () => api.get('/staff/attendance/today'),
    requestLeave: (leaveData) => api.post('/staff/leave-requests', leaveData),
    getLeaveRequests: () => api.get('/staff/leave-requests'),
    cancelLeaveRequest: (id) => api.put(`/staff/leave-requests/${id}/cancel`),
};

// Medical endpoints (Lab tech & Nurse)
export const medicalAPI = {
    uploadTestReport: (reportData) => api.post('/medical/test-reports', reportData),
    getTestReports: (filters) => api.get('/medical/test-reports', { params: filters }),
    recordVitalSigns: (vitalData) => api.post('/medical/vital-signs', vitalData),
    getVitalSigns: (patientId) => api.get(`/medical/vital-signs?patient_id=${patientId}`),
    getMedicalRecords: (patientId) =>
        api.get(`/medical/medical-records${patientId ? `?patient_id=${patientId}` : ''}`),
    updatePatientArrival: (appointmentId) =>
        api.put(`/medical/patient-arrival/${appointmentId}`),
};

// Inventory endpoints (Pharmacist)
export const inventoryAPI = {
    getMedicines: (filters) => api.get('/inventory/medicines', { params: filters }),
    addMedicine: (medicineData) => api.post('/inventory/medicines', medicineData),
    updateStock: (medicineId, data) =>
        api.put(`/inventory/inventory/${medicineId}/update-stock`, data),
    getStockAlerts: () => api.get('/inventory/stock-alerts'),
    dispensePrescription: (prescriptionId) =>
        api.put(`/inventory/prescriptions/${prescriptionId}/dispense`),
};

// Ward endpoints (Ward Manager)
export const wardAPI = {
    getWards: () => api.get('/ward/wards'),
    getWardBeds: (wardId) => api.get(`/ward/wards/${wardId}/beds`),
    getAvailableBeds: () => api.get('/ward/beds/available'),
    assignBed: (bedId, patientId) =>
        api.put(`/ward/beds/${bedId}/assign`, { patient_id: patientId }),
    dischargeBed: (bedId) => api.put(`/ward/beds/${bedId}/discharge`),
};

// Billing endpoints (Financial Manager)
export const billingAPI = {
    createBill: (billData) => api.post('/billing/bills', billData),
    processBillPayment: (billId, paymentData) =>
        api.post(`/billing/bills/${billId}/pay`, paymentData),
    getBills: (filters) => api.get('/billing/bills', { params: filters }),
    getFinancialReports: (filters) =>
        api.get('/billing/financial-reports', { params: filters }),
    addExpense: (expenseData) => api.post('/billing/expenses', expenseData),
};

// Appointment endpoints
export const appointmentAPI = {
    getAppointments: (filters) => api.get('/patient/appointments', { params: filters }),
};

export default api;
