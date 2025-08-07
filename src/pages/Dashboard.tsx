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
  Activity,
} from "lucide-react";
import heroImage from "@/assets/pharmacy-hero.jpg";
import { useAuth } from "@/lib/auth.tsx";
import { 
  getPharmacistRequests, 
  updatePrescriptionRequestStatus, 
  PrescriptionRequest,
  getPatients 
} from "@/lib/dataStore";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    todayRevenue: 0,
    pendingPrescriptions: 0,
    totalPatients: 0,
    lowStockAlerts: 0,
    expiringItems: 0,
  });
  const [prescriptionRequests, setPrescriptionRequests] = useState<PrescriptionRequest[]>([]);

  useEffect(() => {
    // Stats calculation will be re-implemented in a later step
    // setStats(getStats());
    
    // Load prescription requests for this pharmacist
    const requests = getPharmacistRequests();
    setPrescriptionRequests(requests.filter(r => r.status === 'pending'));
    
    // Set up polling to check for new requests every 30 seconds
    const interval = setInterval(() => {
      const updatedRequests = getPharmacistRequests();
      setPrescriptionRequests(updatedRequests.filter(r => r.status === 'pending'));
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const handleRequestAction = (requestId: string, status: 'approved' | 'rejected') => {
    if (!user) return;
    
    const success = updatePrescriptionRequestStatus(requestId, status, user.id);
    if (success) {
      // Refresh the requests
      const requests = getPharmacistRequests();
      setPrescriptionRequests(requests.filter(r => r.status === 'pending'));
      
      alert(`Prescription request ${status} successfully!`);
    }
  };

  const getPatientName = (patientId: string) => {
    const patients = getPatients();
    const patient = patients.find(p => p.id === patientId);
    return patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown Patient';
  };

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-primary-dark p-8 text-primary-foreground">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user?.name}
          </h1>
          <p className="text-primary-foreground/80 mb-4">
            Here's what's happening in your pharmacy today.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              <span>System Status: Operational</span>
            </div>
          </div>
        </div>
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Today's Revenue"
          value={`$${stats.todayRevenue.toFixed(2)}`}
          icon={DollarSign}
        />
        <KPICard
          title="Pending Prescriptions"
          value={stats.pendingPrescriptions.toString()}
          icon={FileText}
        />
        <KPICard
          title="Low Stock Alerts"
          value={stats.lowStockAlerts.toString()}
          icon={AlertTriangle}
        />
        <KPICard
          title="Expiring Soon"
          value={stats.expiringItems.toString()}
          icon={Clock}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesTrendChart />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>

      <div>
        <PrescriptionQueue />
      </div>

      {/* Prescription Requests Section */}
      {prescriptionRequests.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Pending Prescription Requests ({prescriptionRequests.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Medication</TableHead>
                  <TableHead>Condition</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Urgency</TableHead>
                  <TableHead>Requested</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prescriptionRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell className="font-medium">
                      {getPatientName(request.patientId)}
                    </TableCell>
                    <TableCell>{request.medication}</TableCell>
                    <TableCell>{request.condition}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{request.doctorName}</div>
                        <div className="text-sm text-muted-foreground">{request.doctorPhone}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={
                        request.urgency === 'high' ? 'destructive' : 
                        request.urgency === 'medium' ? 'default' : 'secondary'
                      }>
                        {request.urgency}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          onClick={() => handleRequestAction(request.id, 'approved')}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => handleRequestAction(request.id, 'rejected')}
                        >
                          Reject
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {prescriptionRequests.some(r => r.notes) && (
              <div className="mt-4 space-y-2">
                <h4 className="font-semibold">Additional Notes:</h4>
                {prescriptionRequests.filter(r => r.notes).map(request => (
                  <div key={request.id} className="text-sm bg-muted p-2 rounded">
                    <strong>{getPatientName(request.patientId)}:</strong> {request.notes}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard title="Active Patients" value={stats.totalPatients.toString()} icon={Users} />
        <KPICard title="Inventory Value" value="$0" icon={Package} />
        <KPICard title="Monthly Growth" value="0%" icon={TrendingUp} />
      </div>
    </div>
  );
};

export default Dashboard;
