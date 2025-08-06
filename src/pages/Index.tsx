import { Layout } from "@/components/Layout";
import { KPICard } from "@/components/KPICard";
import { SalesTrendChart } from "@/components/SalesTrendChart";
import { PrescriptionQueue } from "@/components/PrescriptionQueue";
import { QuickActions } from "@/components/QuickActions";
import {
  DollarSign,
  FileText,
  AlertTriangle,
  Clock,
  Users,
  Package,
  TrendingUp,
  Activity
} from "lucide-react";
import heroImage from "@/assets/pharmacy-hero.jpg";

const Index = () => {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-primary-dark p-8 text-primary-foreground">
          <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-2">Welcome back, Dr. Johnson</h1>
            <p className="text-primary-foreground/80 mb-4">
              Your pharmacy dashboard is ready. Here's what's happening today.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                <span>System Status: Operational</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>42 patients served today</span>
              </div>
            </div>
          </div>
          <div 
            className="absolute inset-0 opacity-10 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Today's Revenue"
            value="$12,847"
            change={8.2}
            changeLabel="vs yesterday"
            icon={DollarSign}
            variant="success"
          />
          <KPICard
            title="Pending Prescriptions"
            value={23}
            change={-12.5}
            changeLabel="vs yesterday"
            icon={FileText}
            variant="warning"
          />
          <KPICard
            title="Low Stock Alerts"
            value={7}
            change={15.3}
            changeLabel="new alerts"
            icon={AlertTriangle}
            variant="destructive"
          />
          <KPICard
            title="Expiring Soon"
            value={14}
            change={-5.2}
            changeLabel="items"
            icon={Clock}
          />
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sales Trend Chart - Takes 2 columns */}
          <div className="lg:col-span-2">
            <SalesTrendChart />
          </div>
          
          {/* Quick Actions - Takes 1 column */}
          <div>
            <QuickActions />
          </div>
        </div>

        {/* Prescription Queue - Full Width */}
        <PrescriptionQueue />

        {/* Additional KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KPICard
            title="Active Patients"
            value="1,247"
            change={3.1}
            changeLabel="this month"
            icon={Users}
            variant="success"
          />
          <KPICard
            title="Inventory Value"
            value="$847K"
            change={1.8}
            changeLabel="vs last month"
            icon={Package}
          />
          <KPICard
            title="Monthly Growth"
            value="12.4%"
            change={2.3}
            changeLabel="revenue growth"
            icon={TrendingUp}
            variant="success"
          />
        </div>
      </div>
    </Layout>
  );
};

export default Index;
