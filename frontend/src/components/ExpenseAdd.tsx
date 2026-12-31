import type { Expense } from "../types/Expense";

interface ExpenseaddProps {
    addExpense: (expense: Expense) => void;
}


function ExpenseAdd({ addExpense }: ExpenseaddProps) {

   function handleAddExpense() {
    const id = Date.now().toString();

    const newExpense: Expense = {
        id: id,
        date: new Date().toISOString(),
        description: `New expense ${id}`,
        payer: Math.random() < 0.5 ? "Alice" : "Bob",
        amount: Number((Math.random() * 100).toFixed(2)),
    };

    addExpense(newExpense);
}
  

    return (
        <div className="expense-add">
            <button onClick={handleAddExpense}>Add </button>
        </div>
    );
}


export default ExpenseAdd;



