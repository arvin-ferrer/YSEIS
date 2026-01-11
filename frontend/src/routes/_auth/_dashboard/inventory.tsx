import { createFileRoute } from '@tanstack/react-router';
import ItemsView from '@/features/items/views/ItemsView';
import { adminGuard } from '@/router/guards/adminGuard';

export const Route = createFileRoute('/_auth/_dashboard/inventory')({
  beforeLoad: adminGuard,
  component: ItemsView,
});
