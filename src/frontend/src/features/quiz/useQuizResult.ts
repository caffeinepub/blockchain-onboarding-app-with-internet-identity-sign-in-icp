import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import type { QuizResult } from '../../backend';

interface QuizAnswersData {
  selectedAnswers: number[];
  score: number;
}

export function useGetQuizResult() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  const query = useQuery<QuizResult | null>({
    queryKey: ['quizResult'],
    queryFn: async () => {
      if (!actor || !identity) return null;
      const principal = identity.getPrincipal();
      return actor.getQuizResult(principal);
    },
    enabled: !!actor && !!identity && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && !!identity && query.isFetched,
  };
}

export function useSaveQuizResult() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (result: QuizResult) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveQuizResult(result);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizResult'] });
    },
  });
}

// Store quiz answers in React Query cache for passing between pages
export function useSetQuizAnswers() {
  const queryClient = useQueryClient();
  
  return (data: QuizAnswersData) => {
    queryClient.setQueryData(['quizAnswers'], data);
  };
}

export function useGetQuizAnswers(): QuizAnswersData | undefined {
  const queryClient = useQueryClient();
  return queryClient.getQueryData(['quizAnswers']);
}

