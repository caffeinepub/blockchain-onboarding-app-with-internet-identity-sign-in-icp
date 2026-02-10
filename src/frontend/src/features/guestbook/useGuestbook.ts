import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import type { EnhancedGuestbookEntry } from '../../backend';

export function useGetGuestbookEntries() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  const principalString = identity?.getPrincipal().toString() || 'anon';

  return useQuery<EnhancedGuestbookEntry[]>({
    queryKey: ['guestbookEntries', principalString],
    queryFn: async () => {
      if (!actor || !identity) return [];
      return actor.getGuestbookEntries(BigInt(100));
    },
    enabled: !!actor && !!identity && !actorFetching,
    retry: false,
    refetchInterval: 3000, // Poll every 3 seconds for live updates
  });
}

export function useAddGuestbookEntry() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  const principalString = identity?.getPrincipal().toString() || 'anon';

  return useMutation({
    mutationFn: async (message: string) => {
      if (!actor) throw new Error('Actor not available');
      if (!identity) throw new Error('Must be authenticated to post');
      return actor.addGuestbookEntry(message);
    },
    onSuccess: () => {
      // Invalidate and refetch the guestbook entries
      queryClient.invalidateQueries({ queryKey: ['guestbookEntries', principalString] });
    },
  });
}
