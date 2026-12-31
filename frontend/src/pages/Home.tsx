import type { Expense } from "../types/Expense";
import  ExpenseItem  from "../components/ExpenseItem";
import ExpenseAdd from "../components/ExpenseAdd";
import useExpenses from "../hooks/useExpenses";
import { useState } from "react";



 export const Home = () => {

     const {expenses , loading, error, addExpense , resetExpenses} = useExpenses();
     const [message, setMessage] = useState("");

     const handleReset = async () => {
      await resetExpenses();
      setMessage("Dépenses réinitialisées !");
      setTimeout(() => setMessage(""), 3000);   // l'efface après 3 secondes
    };
        
    return (
        <div className="home">
            <h1>Expense Tracker</h1>
            {loading && <p>Loading expenses...</p>}
            {error && <p>Error loading expenses: {error}</p>}
            {!loading && !error && expenses.length === 0 && <p>No expenses found.</p>}
            <div className="expenses-list">
                {expenses.map((expense: Expense) => (
                    <ExpenseItem key={expense.id} expense={expense} />
                ))} 
                <ExpenseAdd addExpense={addExpense} />
               <button onClick={handleReset}>Reset Data</button>
{message && !error && <p>{message}</p>}
                  
            </div>
        </div>
    );
}

export default Home;