import { createFileRoute } from '@tanstack/react-router';
import { adminGuard } from '@/router/guards/adminGuard';

export const Route = createFileRoute('/admin/_layout')({
  beforeLoad: adminGuard,
});
