
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  variant?: "success" | "warning" | "destructive";
}

export const KPICard = ({ title, value, icon: Icon, variant }: KPICardProps) => {
  const variantClasses = {
    success: "border-green-500",
    warning: "border-yellow-500",
    destructive: "border-red-500",
  };

  return (
    <Card className={`border-l-4 ${variant ? variantClasses[variant] : ""}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
};

