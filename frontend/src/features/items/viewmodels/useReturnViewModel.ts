import { queryClient } from '@/lib/queryClient';
import { transactionService } from '@/services/transactionService';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

export function useReturnViewModel({
  onSuccess,
}: { onSuccess?: () => void } = {}) {
  const returnMutation = useMutation({
    mutationFn: async (transactionId: string) => {
      return transactionService.completeTransaction(transactionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['transactions-me'] });
      toast.success('Item marked as returned successfully');
      onSuccess?.();
    },
  });

  const markAsReturned = (transactionId: string) => {
    returnMutation.mutate(transactionId);
  };

  return {
    markAsReturned,
    isLoading: returnMutation.isPending,
  };
}
