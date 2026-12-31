import type  { Expense } from "../types/Expense.ts";
import fs from "node:fs";
import path from "node:path";

const filePath = path.join(import.meta.dirname, "../data/expenses.json");
const initExpense = path.join(import.meta.dirname, "../data/expenses.init.json")

export function getAllExpenses(): Expense[] {
  const text = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(text);
}

export function addExpense(expense: Expense) {
         const expenses = getAllExpenses();
         expenses.push(expense);

         fs.writeFileSync(filePath, JSON.stringify(expenses, null, 2));  // 3. enregistrer

    return expense;
}

export function reset() {
    const expense = fs.readFileSync(initExpense,"utf-8");
     fs.writeFileSync(filePath,expense); 
    return JSON.parse(expense);
}