import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import { getPrescriptions, getPatients, type Prescription, type Patient } from "@/lib/dataStore";
import { useState, useEffect } from "react";

const Prescriptions = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    setPrescriptions(getPrescriptions());
    setPatients(getPatients());
  }, []);

  const getPatientName = (patientId: string): string => {
    const patient = patients.find(p => p.id === patientId);
    return patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown Patient';
  };

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const patientName = getPatientName(prescription.patientId);
    const drugName = prescription.drugName || '';
    
    const matchesSearch = patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         drugName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || prescription.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'pending': return 'secondary';
      case 'filled': return 'default';
      case 'ready': return 'default';
      default: return 'secondary';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Prescriptions</h1>
        <Button asChild>
          <Link to="/new-prescription">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Prescription
          </Link>
        </Button>
      </div>
      <div className="flex justify-between mb-4">
        <Input
          placeholder="Search by patient or medication..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Filter by Status: {statusFilter}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Status</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setStatusFilter("All")}>
              All
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter("Pending")}>
              Pending
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter("Filled")}>
              Filled
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter("Ready")}>
              Ready
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Patient</TableHead>
            <TableHead>Medication</TableHead>
            <TableHead>Dosage</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Notes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredPrescriptions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center">
                No prescriptions found.
              </TableCell>
            </TableRow>
          ) : (
            filteredPrescriptions.map((prescription) => (
              <TableRow key={prescription.id}>
                <TableCell className="font-medium">{getPatientName(prescription.patientId)}</TableCell>
                <TableCell>{prescription.drugName}</TableCell>
                <TableCell>{prescription.dosage}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(prescription.status)}>
                    {prescription.status}
                  </Badge>
                </TableCell>
                <TableCell>{new Date(prescription.createdAt).toLocaleDateString()}</TableCell>
                <TableCell className="max-w-xs truncate">{prescription.notes || '-'}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default Prescriptions;