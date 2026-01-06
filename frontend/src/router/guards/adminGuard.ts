import { redirect } from '@tanstack/react-router';
import { ROUTE_PATHS } from '../path';
import { router } from '../router';

export const adminGuard = async ({
  context,
}: {
  context: (typeof router)['options']['context'];
}) => {
  const user = await context.getUser();

  if (!user) {
    throw redirect({ to: ROUTE_PATHS.SIGN_IN });
  }

  if (user.role !== 'admin') {
    throw redirect({ to: ROUTE_PATHS.HOME });
  }
};
