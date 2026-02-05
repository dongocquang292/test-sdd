import { useState } from 'react';

interface UseLoadingReturn {
  isLoading: boolean;
  startLoading: () => void;
  stopLoading: () => void;
  withLoading: <T>(action: () => Promise<T>) => Promise<T>;
}

/**
 * Custom hook to manage loading state and prevent spam clicks
 * Follows clean code principles with clear naming
 */
export const useLoading = (initialState = false): UseLoadingReturn => {
  const [isLoading, setIsLoading] = useState(initialState);

  const startLoading = () => setIsLoading(true);
  const stopLoading = () => setIsLoading(false);

  const withLoading = async <T,>(action: () => Promise<T>): Promise<T> => {
    if (isLoading) {
      throw new Error('Action already in progress');
    }

    try {
      startLoading();
      return await action();
    } finally {
      stopLoading();
    }
  };

  return {
    isLoading,
    startLoading,
    stopLoading,
    withLoading,
  };
};
