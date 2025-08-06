import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Clock, User, FileText, CheckCircle } from "lucide-react";

const prescriptions = [
  {
    id: "RX001",
    patient: "Emma Watson",
    medication: "Amoxicillin 500mg",
    status: "new",
    priority: "urgent",
    submittedAt: "2 min ago",
    prescriber: "Dr. Smith"
  },
  {
    id: "RX002",
    patient: "John Doe",
    medication: "Metformin 850mg",
    status: "verification",
    priority: "normal",
    submittedAt: "15 min ago",
    prescriber: "Dr. Johnson"
  },
  {
    id: "RX003",
    patient: "Sarah Connor",
    medication: "Lisinopril 10mg",
    status: "dispensing",
    priority: "normal",
    submittedAt: "32 min ago",
    prescriber: "Dr. Williams"
  },
  {
    id: "RX004",
    patient: "Mike Ross",
    medication: "Atorvastatin 40mg",
    status: "ready",
    priority: "normal",
    submittedAt: "1 hour ago",
    prescriber: "Dr. Brown"
  },
  {
    id: "RX005",
    patient: "Rachel Green",
    medication: "Omeprazole 20mg",
    status: "completed",
    priority: "normal",
    submittedAt: "2 hours ago",
    prescriber: "Dr. Davis"
  }
];

const getStatusConfig = (status: string) => {
  switch (status) {
    case "new":
      return { color: "bg-info text-info-foreground", label: "New" };
    case "verification":
      return { color: "bg-warning text-warning-foreground", label: "Verification" };
    case "dispensing":
      return { color: "bg-primary text-primary-foreground", label: "Dispensing" };
    case "ready":
      return { color: "bg-success text-success-foreground", label: "Ready" };
    case "completed":
      return { color: "bg-muted text-muted-foreground", label: "Completed" };
    default:
      return { color: "bg-muted text-muted-foreground", label: "Unknown" };
  }
};

const getPriorityConfig = (priority: string) => {
  switch (priority) {
    case "urgent":
      return { color: "text-destructive border-destructive", label: "Urgent" };
    case "normal":
      return { color: "text-muted-foreground border-border", label: "Normal" };
    default:
      return { color: "text-muted-foreground border-border", label: "Normal" };
  }
};

export function PrescriptionQueue() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Live Prescription Queue
        </CardTitle>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {prescriptions.map((prescription) => {
          const statusConfig = getStatusConfig(prescription.status);
          const priorityConfig = getPriorityConfig(prescription.priority);
          
          return (
            <div
              key={prescription.id}
              className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="text-xs">
                    {prescription.patient.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{prescription.patient}</h4>
                    {prescription.priority === "urgent" && (
                      <Badge variant="destructive" className="text-xs px-1.5 py-0.5">
                        Urgent
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm font-medium text-foreground">{prescription.medication}</p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {prescription.prescriber}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {prescription.submittedAt}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge className={`text-xs ${statusConfig.color}`}>
                  {statusConfig.label}
                </Badge>
                <Button variant="ghost" size="sm">
                  <CheckCircle className="h-4 w-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}