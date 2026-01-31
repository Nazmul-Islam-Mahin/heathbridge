# Hospital Management System - Backend

Flask backend for hospital management system with role-based access control.

## Quick Start

### 1. Install Dependencies

```bash
# Activate virtual environment
source venv/bin/activate

# Install requirements
pip install -r requirements.txt
```

### 2. Set up Database

```bash
# Initialize database
flask db upgrade

# Seed mock users for testing
python seed_users.py
```

### 3. Run the Server

```bash
python3 run.py
```

Server will run at `http://localhost:5000`

## Mock User Credentials

After running `seed_users.py`, you can login with these credentials:

| Role | Email | Password |
|------|-------|----------|
| **Lab Technician** | labtech@hospital.com | password123 |
| **Nurse** | nurse@hospital.com | password123 |
| **Pharmacist** | pharmacist@hospital.com | password123 |
| **Ward Manager** | wardmanager@hospital.com | password123 |
| **Financial Manager** | finance@hospital.com | password123 |
| **Admin** | admin@hospital.com | admin123 |
| **Patient** (test) | patient@hospital.com | password123 |
| **Doctor** (test) | doctor@hospital.com | password123 |

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile (requires JWT)
- `PUT /api/auth/profile` - Update profile (requires JWT)

### Staff (Attendance & Leave)
- `POST /api/staff/attendance/check-in` - Check in
- `POST /api/staff/attendance/check-out` - Check out
- `GET /api/staff/attendance/today` - Today's attendance
- `GET /api/staff/attendance/history` - Attendance history
- `POST /api/staff/leave-requests` - Request leave
- `GET /api/staff/leave-requests` - Get leave requests

### Medical (Lab & Nurse)
- `POST /api/medical/test-reports` - Upload test report
- `GET /api/medical/test-reports` - Get test reports
- `POST /api/medical/vital-signs` - Record vital signs
- `GET /api/medical/vital-signs` - Get vital signs
- `GET /api/medical/medical-records` - Get medical records

### Inventory (Pharmacist)
- `GET /api/inventory/medicines` - Get medicines
- `POST /api/inventory/medicines` - Add medicine
- `PUT /api/inventory/inventory/{id}/update-stock` - Update stock
- `GET /api/inventory/stock-alerts` - Get stock alerts
- `PUT /api/inventory/prescriptions/{id}/dispense` - Dispense prescription

### Ward (Ward Manager)
- `GET /api/ward/wards` - Get all wards
- `GET /api/ward/wards/{id}/beds` - Get ward beds
- `GET /api/ward/beds/available` - Get available beds
- `PUT /api/ward/beds/{id}/assign` - Assign bed
- `PUT /api/ward/beds/{id}/discharge` - Discharge bed

### Billing (Financial Manager)
- `POST /api/billing/bills` - Create bill
- `POST /api/billing/bills/{id}/pay` - Process payment
- `GET /api/billing/bills` - Get bills
- `GET /api/billing/financial-reports` - Get financial reports
- `POST /api/billing/expenses` - Add expense

## Environment Variables

Create a `.env` file:

```
FLASK_APP=run.py
FLASK_ENV=development
SECRET_KEY=your-secret-key
DATABASE_URL=sqlite:///hospital.db
JWT_SECRET_KEY=your-jwt-secret
```

## Development

```bash
# Run tests
pytest

# Run with debug mode
export FLASK_ENV=development
python3 run.py
```
