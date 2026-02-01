import { useQuery } from '@tanstack/react-query';
import { fetchWords } from '../api/get-words';

export function useWords() {
  const { data: words, isLoading, isError, error } = useQuery({
    queryKey: ['words'],
    queryFn: fetchWords,
  });

  return {
    words: words || [],
    isLoading,
    isError,
    error,
  };
}

