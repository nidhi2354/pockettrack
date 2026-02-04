import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { DollarSign, BarChart } from "lucide-react";

type SummaryDashboardProps = {
  total: number;
  categoryTotal: number;
  selectedCategory: string;
};

export function SummaryDashboard({ total, categoryTotal, selectedCategory }: SummaryDashboardProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(total)}</div>
          <p className="text-xs text-muted-foreground">Sum of all your expenses</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            {selectedCategory === "All" ? "Filtered Total" : `${selectedCategory} Total`}
          </CardTitle>
          <BarChart className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(categoryTotal)}</div>
          <p className="text-xs text-muted-foreground">
            {selectedCategory === "All" ? "Across all categories" : `Total for ${selectedCategory}`}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
