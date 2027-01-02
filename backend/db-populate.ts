import { db } from './src/prisma/db.ts';

async function main() {
  const expenses = await db.orm.public.Expense.createAll(
    [{
        date:  '2025-01-16',
        amount: 100,
        description: 'Groceries',
        payer: 'Alice',
    },
    {
        date:  '2025-01-17',
        amount: 50,
        description: 'Gas',
        payer: 'Bob',
    }]);
  console.log(expenses);
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });