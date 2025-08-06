import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  UserPlus, 
  Package, 
  ShoppingCart, 
  FileText, 
  AlertTriangle 
} from "lucide-react";

const quickActions = [
  {
    title: "New Sale",
    description: "Process OTC or prescription pickup",
    icon: ShoppingCart,
    variant: "default" as const,
    action: () => console.log("New Sale")
  },
  {
    title: "Add Patient",
    description: "Register new patient profile",
    icon: UserPlus,
    variant: "secondary" as const,
    action: () => console.log("Add Patient")
  },
  {
    title: "Receive Stock",
    description: "Log incoming inventory shipment",
    icon: Package,
    variant: "secondary" as const,
    action: () => console.log("Receive Stock")
  },
  {
    title: "New Prescription",
    description: "Manual prescription entry",
    icon: FileText,
    variant: "secondary" as const,
    action: () => console.log("New Prescription")
  },
  {
    title: "Stock Alert",
    description: "Review low inventory items",
    icon: AlertTriangle,
    variant: "outline" as const,
    action: () => console.log("Stock Alert")
  },
  {
    title: "Quick Add",
    description: "Fast product or service entry",
    icon: Plus,
    variant: "outline" as const,
    action: () => console.log("Quick Add")
  }
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant}
              className="h-auto p-4 flex flex-col items-start gap-2 text-left"
              onClick={action.action}
            >
              <div className="flex items-center gap-2 w-full">
                <action.icon className="h-5 w-5" />
                <span className="font-medium">{action.title}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {action.description}
              </span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}