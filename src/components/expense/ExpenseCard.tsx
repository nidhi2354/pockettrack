import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2 } from "lucide-react";
import { type Expense, CATEGORY_ICONS } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type ExpenseCardProps = {
  expense: Expense;
  onDelete: (id: string) => void;
};

export function ExpenseCard({ expense, onDelete }: ExpenseCardProps) {
  const Icon = CATEGORY_ICONS[expense.category];

  return (
    <Card className="flex flex-col rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-semibold leading-tight">
              {expense.title}
            </CardTitle>
            <CardDescription className="text-xs">
              {expense.date.toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </CardDescription>
          </div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 -mt-2 -mr-2 shrink-0">
                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete this expense.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => onDelete(expense.id)}>
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardHeader>
      <CardContent className="flex-grow pt-0 pb-4">
        <p className="text-2xl font-bold text-foreground">
          {formatCurrency(expense.amount)}
        </p>
      </CardContent>
      <CardFooter>
        <Badge variant="secondary" className="flex items-center gap-1.5 py-1 px-2">
          <Icon className="h-3.5 w-3.5" />
          <span className="text-xs font-medium">{expense.category}</span>
        </Badge>
      </CardFooter>
    </Card>
  );
}
