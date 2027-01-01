import { useEffect, useState } from "react";
import type { Expense } from "../types/Expense";
const host = import.meta.env.VITE_API_URL || "http://unknown-api-url.com";

function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);



  const fetchExpenses = async () => {
    try {
        const response = await fetch(`${host}/api/expenses`);
        if(!response.ok){
            throw new Error("Impossible de charger les dépenses");
        }
        const data = await response.json();
        setExpenses(data);
        setError(null);
  } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur inconnue");
 } finally {
    setLoading(false);                               // fini d'attendre
  }
};

  const addExpense = async (expense: Expense) => {
  try {
    const response = await fetch(`${host}/api/expenses`, {
      method: "POST",                                   // on ajoute, on ne lit pas
      headers: { "Content-Type": "application/json" },  // « je t'envoie du JSON »
      body: JSON.stringify(expense),                    // la dépense, en texte
    });
    if (!response.ok) {
      throw new Error("Impossible d'ajouter la dépense");
    }
    await fetchExpenses();                              // recharger la liste
  } catch (err) {
    setError(err instanceof Error ? err.message : "Erreur inconnue");
  }
};


 const resetExpenses = async () => {
  try {
    const response = await fetch(`${host}/api/expenses/reset`, {
      method: "POST",                                   
      headers: { "Content-Type": "application/json" },  // « je t'envoie du JSON »
    });
    if (!response.ok) {
      throw new Error("Impossible de reset la dépense");
    }
    await fetchExpenses();                              // recharger la liste
  } catch (err) {
    setError(err instanceof Error ? err.message : "Erreur inconnue");
  }
};
useEffect(() => {
  fetchExpenses();
}, []);



  return { expenses, loading, error , addExpense , resetExpenses };



}

export default useExpenses;