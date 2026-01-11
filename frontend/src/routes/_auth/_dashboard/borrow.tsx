import { createFileRoute } from '@tanstack/react-router';
import { adminGuard } from '@/router/guards/adminGuard';

export const Route = createFileRoute('/_auth/_dashboard/borrow')({
  beforeLoad: adminGuard,
  component: () => (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Borrow Request</h1>
      <p className="text-muted-foreground mt-2">Manage borrow requests.</p>
    </div>
  ),
});
