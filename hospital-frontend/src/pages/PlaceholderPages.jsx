import Layout from '../components/common/Layout';

// Placeholder for other pages - implement similarly to those already created
const PlaceholderPage = ({ title }) => (
    <Layout>
        <div>
            <h1 className="text-3xl font-bold mb-6">{title}</h1>
            <div className="card">
                <p className="text-gray-600">This page is under construction. The API integration is ready to be implemented following the same patterns as other pages.</p>
            </div>
        </div>
    </Layout>
);

// Export placeholder components for pharmacist
export const PharmacistInventory = () => <PlaceholderPage title="Medicine Inventory" />;
export const PharmacistPrescriptions = () => <PlaceholderPage title="Prescriptions" />;
export const PharmacistBilling = () => <PlaceholderPage title="Pharmacy Billing" />;

// Export placeholder components for ward
export const WardBedManagement = () => <PlaceholderPage title="Bed Management" />;
export const WardAdmissions = () => <PlaceholderPage title="Patient Admissions" />;
export const WardDischarges = () => <PlaceholderPage title="Patient Discharges" />;

// Export placeholder components for financial
export const FinancialBilling = () => <PlaceholderPage title="Billing Management" />;
export const FinancialReports = () => <PlaceholderPage title="Financial Reports" />;
