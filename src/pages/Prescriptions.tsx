import { Layout } from "@/components/Layout";

const Prescriptions = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Prescription Workflow</h1>
        </div>
        <div className="bg-card rounded-lg p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">Coming Soon</h2>
          <p className="text-muted-foreground">Kanban-style prescription workflow with automated safety checks</p>
        </div>
      </div>
    </Layout>
  );
};

export default Prescriptions;