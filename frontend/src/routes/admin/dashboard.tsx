import { adminGuard } from '@/router/guards/adminGuard';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/admin/dashboard')({
  beforeLoad: adminGuard,
  component: AdminDashboard,
});

function AdminDashboard() {
  return <div>Admin Only</div>;
}
