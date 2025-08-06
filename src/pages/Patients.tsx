import { Layout } from "@/components/Layout";

const Patients = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Patient Management</h1>
        </div>
        <div className="bg-card rounded-lg p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">Coming Soon</h2>
          <p className="text-muted-foreground">Comprehensive patient CRM with adherence tracking</p>
        </div>
      </div>
    </Layout>
  );
};

export default Patients;