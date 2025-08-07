import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getPrescriptions, updatePrescriptionStatus, type Prescription } from "@/lib/dataStore";
import { useEffect, useState } from "react";

export const PrescriptionQueue = () => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);

  useEffect(() => {
    setPrescriptions(getPrescriptions());
  }, []);

  const handleStatusChange = (id: string, status: 'filled' | 'ready') => {
    updatePrescriptionStatus(id, status);
    setPrescriptions(getPrescriptions());
  };

  const pendingPrescriptions = prescriptions.filter(p => p.status === 'pending');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Prescription Queue</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Medication</TableHead>
              <TableHead>Dosage</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingPrescriptions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  No pending prescriptions.
                </TableCell>
              </TableRow>
            ) : (
              pendingPrescriptions.map((prescription) => (
                <TableRow key={prescription.id}>
                  <TableCell className="font-medium">{prescription.patientName}</TableCell>
                  <TableCell>{prescription.drugName}</TableCell>
                  <TableCell>{prescription.dosage}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{prescription.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleStatusChange(prescription.id, 'filled')}
                      >
                        Fill
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => handleStatusChange(prescription.id, 'ready')}
                      >
                        Ready
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};