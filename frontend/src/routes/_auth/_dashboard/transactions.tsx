import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/_dashboard/transactions')({
  component: () => (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Transactions</h1>
      <p className="text-muted-foreground mt-2">
        View and manage transactions.
      </p>
    </div>
  ),
});
