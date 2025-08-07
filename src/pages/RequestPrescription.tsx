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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth.tsx";
import { addPrescriptionRequest, getPatientByUserId } from "@/lib/dataStore";

export function RequestPrescriptionForm() {
  const [doctorName, setDoctorName] = useState("");
  const [doctorPhone, setDoctorPhone] = useState("");
  const [medication, setMedication] = useState("");
  const [condition, setCondition] = useState("");
  const [urgency, setUrgency] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!user) {
        alert("Please log in to submit a prescription request.");
        return;
      }

      const patient = getPatientByUserId(user.id);
      if (!patient) {
        alert("Patient record not found. Please contact support.");
        return;
      }

      // Create prescription request that will notify pharmacists
      addPrescriptionRequest({
        patientId: patient.id,
        customerId: user.id,
        doctorName,
        doctorPhone,
        medication,
        condition,
        urgency: urgency as 'low' | 'medium' | 'high',
        notes
      });

      alert(`Prescription request submitted successfully! 

Your request for ${medication} has been sent to the pharmacy. 

The pharmacy team has been notified and will process your request.
You will receive a notification when it's ready for pickup.

Reference: Request submitted ${new Date().toLocaleString()}`);

      // Navigate back to customer dashboard
      navigate("/customer-dashboard");
    } catch (error) {
      alert("Failed to submit prescription request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Request Prescription</CardTitle>
          <CardDescription>
            Submit a prescription request to be verified with your doctor.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="doctor-name">Doctor's Name</Label>
                  <Input 
                    id="doctor-name" 
                    placeholder="Dr. Smith" 
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="doctor-phone">Doctor's Phone</Label>
                  <Input 
                    id="doctor-phone" 
                    placeholder="(555) 123-4567" 
                    value={doctorPhone}
                    onChange={(e) => setDoctorPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="medication">Medication Needed</Label>
                <Input 
                  id="medication" 
                  placeholder="e.g., Amoxicillin 500mg" 
                  value={medication}
                  onChange={(e) => setMedication(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="condition">Medical Condition</Label>
                <Input 
                  id="condition" 
                  placeholder="e.g., Bacterial infection, High blood pressure" 
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="urgency">Urgency Level</Label>
                <Select value={urgency} onValueChange={setUrgency} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select urgency level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="routine">Routine (3-5 business days)</SelectItem>
                    <SelectItem value="urgent">Urgent (24-48 hours)</SelectItem>
                    <SelectItem value="emergency">Emergency (Same day)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea 
                  id="notes" 
                  placeholder="Any additional information for the pharmacist or doctor..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">Important Information:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Your doctor will be contacted to verify this prescription request</li>
                  <li>• Processing time depends on urgency level and doctor availability</li>
                  <li>• You'll receive notifications once the prescription is verified and ready</li>
                  <li>• Emergency requests may require additional verification</li>
                </ul>
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting Request..." : "Submit Prescription Request"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default RequestPrescriptionForm;
