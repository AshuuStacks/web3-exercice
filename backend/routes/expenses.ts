import { Router } from "express";
import { getAllExpenses, addExpense, reset } from "../services/expenses.ts";
import { log } from "console";

const router = Router();

router.get("/expenses", async (req, res) => {
  try {
    res.json(await getAllExpenses());
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Impossible de lire les dépenses" });
  }
});

router.post("/expenses", async (req, res) => {
    const expensesID = req.body;
  try {
    res.json(await addExpense(expensesID));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Impossible de lire les dépenses" });
  } 
});

router.post("/expenses/reset", async (req, res) => {
    
  try {
    res.json({ message: "Dépenses réinitialisées", expenses: await reset() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Impossible de reset les dépenses " });
  } 
});

// ta route POST ira ici

export default router;