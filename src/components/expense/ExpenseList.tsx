import { type Expense } from "@/lib/types";
import { ExpenseCard } from "./ExpenseCard";

type ExpenseListProps = {
  expenses: Expense[];
  onDelete: (id: string) => void;
};

export function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-card/50 py-24 text-center">
        <h3 className="text-xl font-semibold tracking-tight text-muted-foreground">
          No expenses found.
        </h3>
        <p className="text-muted-foreground">Add a new expense or adjust your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {expenses.map((expense) => (
        <ExpenseCard key={expense.id} expense={expense} onDelete={onDelete} />
      ))}
    </div>
  );
}
