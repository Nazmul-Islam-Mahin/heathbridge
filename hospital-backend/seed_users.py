"""
Seed script to create mock users for testing the hospital management system.
Run this after installing dependencies and setting up the database.

Usage:
    python seed_users.py
"""
from app import create_app
from app.extensions import db
from app.models import User, UserRole, Patient, Doctor, Staff, Ward
from app.utils.auth import hash_password
from datetime import datetime

def seed_users():
    app = create_app()
    
    with app.app_context():
        print("🌱 Starting seed process...")
        
        # Clear existing users (CAUTION: Only for testing!)
        print("⚠️  Warning: This will clear existing users!")
        response = input("Continue? (yes/no): ")
        if response.lower() != 'yes':
            print("Seed cancelled.")
            return
        
        # Create mock users for each role
        users_data = [
            # Lab Technician
            {
                "email": "labtech@hospital.com",
                "password": "password123",
                "first_name": "John",
                "last_name": "Smith",
                "phone": "555-0101",
                "role": UserRole.LAB_TECHNICIAN,
                "department": "Laboratory"
            },
            # Nurse
            {
                "email": "nurse@hospital.com",
                "password": "password123",
                "first_name": "Sarah",
                "last_name": "Johnson",
                "phone": "555-0102",
                "role": UserRole.NURSE,
                "department": "General Ward"
            },
            # Pharmacist
            {
                "email": "pharmacist@hospital.com",
                "password": "password123",
                "first_name": "Michael",
                "last_name": "Brown",
                "phone": "555-0103",
                "role": UserRole.PHARMACIST,
                "department": "Pharmacy"
            },
            # Ward Manager
            {
                "email": "wardmanager@hospital.com",
                "password": "password123",
                "first_name": "Emily",
                "last_name": "Davis",
                "phone": "555-0104",
                "role": UserRole.WARD_MANAGER,
                "department": "Ward Management"
            },
            # Financial Manager
            {
                "email": "finance@hospital.com",
                "password": "password123",
                "first_name": "David",
                "last_name": "Wilson",
                "phone": "555-0105",
                "role": UserRole.FINANCIAL_MANAGER,
                "department": "Finance"
            },
            # Admin (bonus)
            {
                "email": "admin@hospital.com",
                "password": "admin123",
                "first_name": "Admin",
                "last_name": "User",
                "phone": "555-0100",
                "role": UserRole.ADMIN,
                "department": "Administration"
            },
            # Sample Patient
            {
                "email": "patient@hospital.com",
                "password": "password123",
                "first_name": "Jane",
                "last_name": "Doe",
                "phone": "555-0201",
                "role": UserRole.PATIENT,
                "blood_group": "O+",
                "emergency_contact": "555-0202"
            },
            # Sample Doctor
            {
                "email": "doctor@hospital.com",
                "password": "password123",
                "first_name": "Dr. Robert",
                "last_name": "Anderson",
                "phone": "555-0301",
                "role": UserRole.DOCTOR,
                "license_number": "MD-12345",
                "specialization": "General Medicine",
                "years_of_experience": 10,
                "consultation_fee": 100.00
            }
        ]
        
        created_users = []
        
        for user_data in users_data:
            # Check if user already exists
            existing = User.query.filter_by(email=user_data["email"]).first()
            if existing:
                print(f"⚠️  User {user_data['email']} already exists, skipping...")
                continue
            
            # Create user
            user = User(
                email=user_data["email"],
                password_hash=hash_password(user_data["password"]),
                first_name=user_data["first_name"],
                last_name=user_data["last_name"],
                phone=user_data.get("phone"),
                role=user_data["role"],
                is_active=True
            )
            
            db.session.add(user)
            db.session.flush()  # Get user.id
            
            # Create role-specific profiles
            if user.role == UserRole.PATIENT:
                patient = Patient(
                    user_id=user.id,
                    blood_group=user_data.get("blood_group"),
                    emergency_contact=user_data.get("emergency_contact")
                )
                db.session.add(patient)
            
            elif user.role == UserRole.DOCTOR:
                doctor = Doctor(
                    user_id=user.id,
                    license_number=user_data.get("license_number"),
                    specialization=user_data.get("specialization"),
                    years_of_experience=user_data.get("years_of_experience"),
                    consultation_fee=user_data.get("consultation_fee", 0.0)
                )
                db.session.add(doctor)
            
            elif user.role in [
                UserRole.STAFF, UserRole.NURSE, UserRole.LAB_TECHNICIAN,
                UserRole.PHARMACIST, UserRole.WARD_MANAGER, UserRole.FINANCIAL_MANAGER,
                UserRole.ADMIN
            ]:
                staff = Staff(
                    user_id=user.id,
                    staff_type=user.role.value,
                    department=user_data.get("department")
                )
                db.session.add(staff)
            
            created_users.append(user_data)
            print(f"✅ Created user: {user_data['email']} ({user_data['role'].value})")
        
        # Create sample wards for ward manager testing
        wards_data = [
            {"name": "General Ward", "type": "general", "capacity": 20, "charge_per_day": 150.0},
            {"name": "ICU", "type": "icu", "capacity": 10, "charge_per_day": 500.0},
            {"name": "Pediatrics", "type": "general", "capacity": 15, "charge_per_day": 200.0},
        ]
        
        for ward_data in wards_data:
            existing_ward = Ward.query.filter_by(name=ward_data["name"]).first()
            if not existing_ward:
                ward = Ward(**ward_data)
                db.session.add(ward)
                print(f"✅ Created ward: {ward_data['name']}")
        
        db.session.commit()
        
        print("\n" + "="*60)
        print("🎉 Seed completed successfully!")
        print("="*60)
        print("\n📋 Login Credentials:")
        print("-" * 60)
        for user in created_users:
            print(f"Role: {user['role'].value:20s} | Email: {user['email']:30s} | Password: {user['password']}")
        print("-" * 60)
        print("\n💡 You can now use these credentials to login to the frontend!")
        print(f"   Frontend: http://localhost:5173")
        print(f"   Backend:  http://localhost:5000")

if __name__ == "__main__":
    seed_users()
