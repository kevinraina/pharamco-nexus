import { Layout } from "@/components/Layout";

const Inventory = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Inventory Management</h1>
        </div>
        <div className="bg-card rounded-lg p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">Coming Soon</h2>
          <p className="text-muted-foreground">Smart inventory management with AI-powered reorder suggestions</p>
        </div>
      </div>
    </Layout>
  );
};

export default Inventory;