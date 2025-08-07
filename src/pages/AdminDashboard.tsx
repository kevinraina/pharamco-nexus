
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/lib/auth.tsx";
import { 
  getAdminStats, 
  getAllUsers, 
  getAllPrescriptions, 
  updateUserRole, 
  deleteUser,
  updatePrescriptionStatus,
  User,
  Prescription 
} from "@/lib/dataStore";

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setStats(getAdminStats());
    setUsers(getAllUsers());
    setPrescriptions(getAllPrescriptions());
  };

  const handleRoleChange = (userId: string, newRole: 'pharmacist' | 'customer' | 'admin') => {
    if (updateUserRole(userId, newRole)) {
      loadData();
    }
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      if (deleteUser(userId)) {
        loadData();
      }
    }
  };

  const handlePrescriptionStatusChange = (prescriptionId: string, status: Prescription['status']) => {
    if (updatePrescriptionStatus(prescriptionId, status)) {
      loadData();
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'pending': return 'outline';
      case 'filled': return 'default';
      case 'ready': return 'secondary';
      case 'cancelled': return 'destructive';
      default: return 'outline';
    }
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin': return 'destructive';
      case 'pharmacist': return 'default';
      case 'customer': return 'secondary';
      default: return 'outline';
    }
  };

  if (!stats) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          Admin Dashboard - Welcome, {user?.name}
        </h1>
        <Button onClick={loadData} variant="outline">
          Refresh Data
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalUsers}</div>
                <p className="text-xs text-muted-foreground">
                  {stats.totalPharmacists} pharmacists, {stats.totalCustomers} customers
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Prescriptions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalPrescriptions}</div>
                <p className="text-xs text-muted-foreground">
                  {stats.prescriptionsByStatus.pending} pending
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${stats.totalRevenue.toFixed(2)}</div>
                <p className="text-xs text-muted-foreground">
                  ${stats.recentActivity.revenue.toFixed(2)} last 30 days
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.recentActivity.prescriptions}</div>
                <p className="text-xs text-muted-foreground">
                  New prescriptions (30 days)
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Prescription Status Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>Pending:</span>
                  <Badge variant="outline">{stats.prescriptionsByStatus.pending}</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Filled:</span>
                  <Badge variant="default">{stats.prescriptionsByStatus.filled}</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Ready:</span>
                  <Badge variant="secondary">{stats.prescriptionsByStatus.ready}</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Cancelled:</span>
                  <Badge variant="destructive">{stats.prescriptionsByStatus.cancelled}</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>Active Users:</span>
                  <Badge variant="default">{stats.totalUsers}</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Total Patients:</span>
                  <Badge variant="secondary">{stats.totalPatients}</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Total Orders:</span>
                  <Badge variant="outline">{stats.totalOrders}</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge variant={getRoleBadgeVariant(user.role)}>
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell className="space-x-2">
                        <select 
                          value={user.role} 
                          onChange={(e) => handleRoleChange(user.id, e.target.value as any)}
                          className="text-sm border rounded px-2 py-1"
                        >
                          <option value="customer">Customer</option>
                          <option value="pharmacist">Pharmacist</option>
                          <option value="admin">Admin</option>
                        </select>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => handleDeleteUser(user.id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Prescription Management</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Drug Name</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prescriptions.map((prescription) => (
                    <TableRow key={prescription.id}>
                      <TableCell className="font-mono text-sm">{prescription.id}</TableCell>
                      <TableCell className="font-medium">{prescription.drugName}</TableCell>
                      <TableCell>{prescription.patientId}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(prescription.status)}>
                          {prescription.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(prescription.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <select 
                          value={prescription.status} 
                          onChange={(e) => handlePrescriptionStatusChange(prescription.id, e.target.value as any)}
                          className="text-sm border rounded px-2 py-1"
                        >
                          <option value="pending">Pending</option>
                          <option value="filled">Filled</option>
                          <option value="ready">Ready</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Analytics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Total Revenue:</span>
                    <span className="font-bold">${stats.totalRevenue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Last 30 Days:</span>
                    <span className="font-bold">${stats.recentActivity.revenue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Average Order Value:</span>
                    <span className="font-bold">
                      ${stats.totalOrders > 0 ? (stats.totalRevenue / stats.totalOrders).toFixed(2) : '0.00'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Operational Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Prescription Fill Rate:</span>
                    <span className="font-bold">
                      {stats.totalPrescriptions > 0 
                        ? Math.round((stats.prescriptionsByStatus.filled / stats.totalPrescriptions) * 100) 
                        : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Active Customers:</span>
                    <span className="font-bold">{stats.totalCustomers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Staff Count:</span>
                    <span className="font-bold">{stats.totalPharmacists}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;

