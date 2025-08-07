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
import { 
  Pill, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  RefreshCw,
  Package,
  DollarSign,
  Activity
} from "lucide-react";
import { useAuth } from "@/lib/auth.tsx";
import { Link } from "react-router-dom";
import { 
  getPatientByUserId,
  getPrescriptions,
  addNotification,
  getUsers,
  Patient,
  Prescription
} from "@/lib/dataStore";
import { useState, useEffect } from "react";

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  // Stats would be derived from this data

  useEffect(() => {
    if (user) {
      const currentPatient = getPatientByUserId(user.id);
      if (currentPatient) {
        setPatient(currentPatient);
        const allPrescriptions = getPrescriptions();
        const patientPrescriptions = allPrescriptions.filter(p => p.patientId === currentPatient.id);
        setPrescriptions(patientPrescriptions);
      }
    }
  }, [user]);

  const handleRefillRequest = (prescriptionId: string) => {
    if (!user || !patient) return;
    
    const prescription = prescriptions.find(p => p.id === prescriptionId);
    if (!prescription) return;
    
    if (prescription.refillsRemaining <= 0) {
      alert('No refills remaining for this prescription. Please contact your doctor for a new prescription.');
      return;
    }
    
    // Notify all pharmacists about the refill request
    const pharmacists = getUsers().filter(u => u.role === 'pharmacist');
    pharmacists.forEach(pharmacist => {
      addNotification({
        userId: pharmacist.id,
        title: 'Refill Request',
        message: `${patient.firstName} ${patient.lastName} requested a refill for ${prescription.drugName}`,
        type: 'prescription_request',
        read: false,
        relatedId: prescriptionId
      });
    });
    
    // Notify the customer that the request was submitted
    addNotification({
      userId: user.id,
      title: 'Refill Request Submitted',
      message: `Your refill request for ${prescription.drugName} has been submitted to the pharmacy. You will be notified when it's ready for pickup.`,
      type: 'system',
      read: false,
      relatedId: prescriptionId
    });
    
    alert(`Refill request for ${prescription.drugName} submitted successfully! 

The pharmacy has been notified and will prepare your refill. 
You will receive a notification when it's ready for pickup.

Reference: ${prescriptionId}`);
  };

  if (!patient) {
    return <div>Loading customer data...</div>;
  }

  return (
    <div className="space-y-6">
       <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {patient.firstName}!
          </h1>
          <p className="text-blue-100 mb-4">
            This is your secure patient portal.
          </p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>My Prescriptions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medication</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Refills</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prescriptions.length > 0 ? (
                prescriptions.map(p => (
                  <TableRow key={p.id}>
                    <TableCell>{p.drugName}</TableCell>
                    <TableCell><Badge>{p.status}</Badge></TableCell>
                    <TableCell>{p.refillsRemaining}</TableCell>
                    <TableCell>
                      <Button onClick={() => handleRefillRequest(p.id)} size="sm" disabled={p.refillsRemaining === 0}>Refill</Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center">No prescriptions found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerDashboard;
