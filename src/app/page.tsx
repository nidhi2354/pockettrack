"use client";

import { useState, useEffect, useMemo } from "react";
import { PlusCircle, Filter } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { ExpenseList } from "@/components/expense/ExpenseList";
import { SummaryDashboard } from "@/components/expense/SummaryDashboard";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ExpenseForm } from "@/components/expense/ExpenseForm";
import type { Expense } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [filter, setFilter] = useState("All");
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    try {
      const storedExpenses = localStorage.getItem("expenses");
      if (storedExpenses) {
        const parsedExpenses = JSON.parse(storedExpenses).map((e: any) => ({
          ...e,
          date: new Date(e.date),
        }));
        setExpenses(parsedExpenses);
      }
    } catch (error) {
      console.error("Failed to parse expenses from localStorage", error);
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("expenses", JSON.stringify(expenses));
    }
  }, [expenses, isClient]);

  const addExpense = (newExpenseData: Omit<Expense, "id">) => {
    const newExpense = { ...newExpenseData, id: crypto.randomUUID() };
    setExpenses(
      [...expenses, newExpense].sort((a, b) => b.date.getTime() - a.date.getTime())
    );
    toast({
      title: "Expense Added",
      description: `${newExpense.title} has been added to your expenses.`,
    });
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter((e) => e.id !== id));
    toast({
      title: "Expense Deleted",
      description: "The expense has been removed.",
      variant: "destructive"
    });
  };

  const filteredExpenses = useMemo(() => {
    if (filter === "All") return expenses;
    return expenses.filter((e) => e.category === filter);
  }, [expenses, filter]);

  const totalExpense = useMemo(() => {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const categoryTotal = useMemo(() => {
    return filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  }, [filteredExpenses]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 container mx-auto">
        <SummaryDashboard
          total={totalExpense}
          categoryTotal={categoryTotal}
          selectedCategory={filter}
        />
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Categories</SelectItem>
                {CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <ExpenseForm onAddExpense={addExpense}>
            <Button>
              <PlusCircle />
              Add Expense
            </Button>
          </ExpenseForm>
        </div>
        <div className="flex-1">
          {isClient ? (
            <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
          ) : (
            <div className="flex items-center justify-center h-64">
              <p>Loading expenses...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
