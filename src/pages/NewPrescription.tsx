import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { addPrescription, getPatients, Patient } from "@/lib/dataStore";
import { useAuth } from "@/lib/auth.tsx";

export function NewPrescriptionForm() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<string>("");
  const [drugName, setDrugName] = useState("");
  const [dosage, setDosage] = useState("");
  const [notes, setNotes] = useState("");
  const [refillsRemaining, setRefillsRemaining] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    setPatients(getPatients());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId || !user) {
      alert("Please select a patient.");
      return;
    }
    setIsSubmitting(true);

    try {
      addPrescription({
        patientId: selectedPatientId,
        drugName,
        dosage,
        notes,
        pharmacistId: user.id,
        refillsRemaining,
      });

      alert("Prescription created successfully!");
      navigate("/prescriptions");
    } catch (error) {
      alert("Failed to create prescription.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>New Prescription</CardTitle>
          <CardDescription>
            Select a patient and fill out the prescription details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="patient-select">Select Patient</Label>
              <select
                id="patient-select"
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
                required
                className="w-full p-2 border rounded"
              >
                <option value="" disabled>-- Select a Patient --</option>
                {patients.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.firstName} {p.lastName} (DOB: {p.dateOfBirth})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="drug-name">Drug Name</Label>
                    <Input id="drug-name" value={drugName} onChange={e => setDrugName(e.target.value)} required />
                </div>
                <div>
                    <Label htmlFor="dosage">Dosage</Label>
                    <Input id="dosage" value={dosage} onChange={e => setDosage(e.target.value)} required />
                </div>
            </div>

            <div>
              <Label htmlFor="refills">Refills Remaining</Label>
              <Input id="refills" type="number" value={refillsRemaining} onChange={e => setRefillsRemaining(parseInt(e.target.value, 10))} required />
            </div>

            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} />
            </div>
            
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Create Prescription"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default NewPrescriptionForm;
