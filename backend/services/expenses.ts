import type  { Expense } from "../types/Expense.ts";
import { db } from "../src/prisma/db.ts";

export async function getAllExpenses(): Promise<Expense[]> {
    const expenses = await db.orm.public.Expense.all();
  
  return expenses;
}

export async function addExpense(expense: Expense) {
             const expenses = await db.orm.public.Expense.createAll([{
              date: expense.date,
              description: expense.description,
              payer: expense.payer,
              amount: expense.amount,
             }])
    return expenses;
}

export async function reset() {
await db.orm.public.Expense.where((e) => e.id.gt(0)).deleteAll();
}