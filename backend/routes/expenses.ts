import { Router } from "express";
import { getAllExpenses, addExpense, reset } from "../services/expenses.ts";
import { log } from "console";

const router = Router();

router.get("/expenses", (req, res) => {
  try {
    res.json(getAllExpenses());
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Impossible de lire les dépenses" });
  }
});

router.post("/expenses", (req, res) => {
    const expensesID = req.body;
  try {
    res.json(addExpense(expensesID));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Impossible de lire les dépenses" });
  } 
});

router.post("/expenses/reset", (req, res) => {
    
  try {
    res.json({ message: "Dépenses réinitialisées", expenses: reset() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Impossible de reset les dépenses " });
  } 
});

// ta route POST ira ici

export default router;