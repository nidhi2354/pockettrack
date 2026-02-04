import type { LucideIcon } from "lucide-react";
import { Home, ShoppingCart, Utensils, Car, HeartPulse, Film, Construction } from "lucide-react";

export const CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Utilities",
  "Health",
  "Entertainment",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Expense {
  id: string;
  title: string;
  amount: number;
  date: Date;
  category: Category;
}

export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  Food: Utensils,
  Transport: Car,
  Shopping: ShoppingCart,
  Utilities: Home,
  Health: HeartPulse,
  Entertainment: Film,
  Other: Construction,
};
