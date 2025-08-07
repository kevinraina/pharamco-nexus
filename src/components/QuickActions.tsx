
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";

export const QuickActions = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          <Button asChild>
            <Link to="/new-prescription">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Prescription
            </Link>
          </Button>
          <Button asChild>
            <Link to="/new-patient">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Patient
            </Link>
          </Button>
          <Button asChild>
            <Link to="/pos">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Order
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
