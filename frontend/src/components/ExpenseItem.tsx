import type { Expense } from "../types/Expense";

interface ExpenseItemProps {
    expense: Expense;

}


function ExpenseItem({ expense }: ExpenseItemProps) {
    return (
        <div className="expense-item">
            <div className="expense-date">{expense.date}</div>
            <div className="expense-description">{expense.description}</div>
            <div className="expense-payer">{expense.payer}</div>
            <div className="expense-amount">${expense.amount.toFixed(2)}</div>
        </div>
    );
}


export default ExpenseItem;