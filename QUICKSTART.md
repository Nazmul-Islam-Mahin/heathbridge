# 🚀 Quick Start Guide - Hospital Management System

## Complete Setup in 3 Steps

### Step 1: Setup Backend

```bash
cd ~/Desktop/hospitalms/hospital-backend

# Activate virtual environment
source venv/bin/activate

# Install dependencies (if not already installed)
pip install -r requirements.txt

# Initialize database
flask db upgrade

# Seed mock users for testing
python3 seed_users.py
```

When prompted "Continue? (yes/no):", type `yes` and press Enter.

### Step 2: Start Backend

```bash
# Make sure you're in the backend directory with venv activated
python3 run.py
```

✅ Backend running at: **http://localhost:5000**

### Step 3: Frontend is Already Running!

The frontend is already running at: **http://localhost:5173**

If you need to restart it:
```bash
cd ~/Desktop/hospitalms/hospital-frontend
npm run dev
```

---

## 🔑 Login Credentials

Use these credentials to test different roles:

### Staff Roles (Main Focus)

| **Role** | **Email** | **Password** |
|----------|-----------|--------------|
| 🔬 **Lab Technician** | `labtech@hospital.com` | `password123` |
| 💉 **Nurse** | `nurse@hospital.com` | `password123` |
| 💊 **Pharmacist** | `pharmacist@hospital.com` | `password123` |
| 🛏️ **Ward Manager** | `wardmanager@hospital.com` | `password123` |
| 💰 **Financial Manager** | `finance@hospital.com` | `password123` |

### Additional Roles (For Testing)

| **Role** | **Email** | **Password** |
|----------|-----------|--------------|
| 👤 **Admin** | `admin@hospital.com` | `admin123` |
| 🏥 **Patient** | `patient@hospital.com` | `password123` |
| 👨‍⚕️ **Doctor** | `doctor@hospital.com` | `password123` |

---

## 🧪 Testing Workflow

### 1. Test Lab Technician
1. Login with `labtech@hospital.com` / `password123`
2. **Dashboard**: View test statistics
3. **Attendance**: Click "Check In" button
4. **Test Reports**: Click "Upload Test Report", fill form (Patient ID: 1)

### 2. Test Nurse
1. Login with `nurse@hospital.com` / `password123`
2. **Dashboard**: View patient statistics
3. **Vital Signs**: Click "Record Vital Signs", enter patient data
4. **Medical Records**: Search for patient records
5. **Patient Arrival**: Mark patient arrivals

### 3. Test Pharmacist
1. Login with `pharmacist@hospital.com` / `password123`
2. **Dashboard**: View inventory statistics
3. **Inventory**: View medicines (placeholder - ready for implementation)

### 4. Test Ward Manager
1. Login with `wardmanager@hospital.com` / `password123`
2. **Dashboard**: View bed occupancy
3. **Bed Management**: Manage beds (placeholder - ready for implementation)

### 5. Test Financial Manager
1. Login with `finance@hospital.com` / `password123`
2. **Dashboard**: View financial overview
3. **Billing**: Manage bills (placeholder - ready for implementation)

---

## ✅ What's Working

### **Fully Implemented:**
- ✅ Authentication & role-based routing
- ✅ Lab Technician: Dashboard, Attendance (check-in/out), Test Reports Upload
- ✅ Nurse: Dashboard, Attendance, Medical Records, Patient Arrival, Vital Signs
- ✅ All Dashboards for all 5 roles
- ✅ Mock users with easy credentials
- ✅ API integration with backend

### **Ready for Implementation:**
- 🔄 Pharmacist: Inventory management, Prescription dispensing, Billing
- 🔄 Ward Manager: Bed management, Admissions, Discharges
- 🔄 Financial Manager: Billing management, Financial reports

---

## 📍 URLs

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000
- **API Docs:** See backend README.md

---

## 🐛 Troubleshooting

### Backend won't start?
```bash
cd ~/Desktop/hospitalms/hospital-backend
source venv/bin/activate
pip install -r requirements.txt
python3 run.py
```

### Frontend error?
```bash
cd ~/Desktop/hospitalms/hospital-frontend
npm install
npm run dev
```

### Database issues?
```bash
cd ~/Desktop/hospitalms/hospital-backend
source venv/bin/activate
flask db upgrade
python3 seed_users.py
```

### Can't login?
Make sure you ran `python3 seed_users.py` to create the users!

---

## 🎯 Next Steps

1. **Test all implemented features** with the mock users
2. **Complete placeholder pages** following the patterns in existing pages
3. **Add chart visualizations** for dashboards
4. **Improve UI/UX** with better loading states and animations
5. **Deploy to production** when ready

---

**Happy Testing! 🎉**
