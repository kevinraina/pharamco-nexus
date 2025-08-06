import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data7Days = [
  { name: "Mon", sales: 4200 },
  { name: "Tue", sales: 3800 },
  { name: "Wed", sales: 5200 },
  { name: "Thu", sales: 4600 },
  { name: "Fri", sales: 5800 },
  { name: "Sat", sales: 6200 },
  { name: "Sun", sales: 3400 },
];

const data30Days = [
  { name: "Week 1", sales: 28000 },
  { name: "Week 2", sales: 32000 },
  { name: "Week 3", sales: 29000 },
  { name: "Week 4", sales: 35000 },
];

const data90Days = [
  { name: "Month 1", sales: 124000 },
  { name: "Month 2", sales: 142000 },
  { name: "Month 3", sales: 138000 },
];

const periods = [
  { key: "7d", label: "7D", data: data7Days },
  { key: "30d", label: "30D", data: data30Days },
  { key: "90d", label: "90D", data: data90Days },
];

export function SalesTrendChart() {
  const [selectedPeriod, setSelectedPeriod] = useState("7d");
  
  const currentData = periods.find(p => p.key === selectedPeriod)?.data || data7Days;
  const totalSales = currentData.reduce((sum, item) => sum + item.sales, 0);
  const avgSales = totalSales / currentData.length;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>Sales Trends</CardTitle>
          <div className="flex items-center gap-4 mt-2">
            <div className="text-2xl font-bold">${totalSales.toLocaleString()}</div>
            <Badge variant="secondary" className="text-success bg-success/10">
              +12.5%
            </Badge>
          </div>
        </div>
        <div className="flex gap-1">
          {periods.map((period) => (
            <Button
              key={period.key}
              variant={selectedPeriod === period.key ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPeriod(period.key)}
            >
              {period.label}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={currentData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis 
                dataKey="name" 
                className="text-xs text-muted-foreground"
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                className="text-xs text-muted-foreground"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
                formatter={(value: any) => [`$${value.toLocaleString()}`, "Sales"]}
              />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, fill: "hsl(var(--primary))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Average per period</p>
            <p className="font-medium">${Math.round(avgSales).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Peak sales</p>
            <p className="font-medium">${Math.max(...currentData.map(d => d.sales)).toLocaleString()}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}