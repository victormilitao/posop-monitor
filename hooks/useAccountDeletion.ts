import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { accountDeletionService } from '../services';

export function useAccountDeletion(userId: string) {
    const client = useQueryClient();
    const queryKey = ['account-deletion-request', userId] as const;
    const request = useQuery({
        queryKey,
        queryFn: () => accountDeletionService.getRequestedAt(userId),
        retry: false,
        networkMode: 'always',
    });
    const submit = useMutation({
        mutationFn: () => accountDeletionService.requestDeletion(userId),
        networkMode: 'always',
        retry: false,
        onSuccess: (requestedAt) => client.setQueryData(queryKey, requestedAt),
    });
    return { request, submit };
}
