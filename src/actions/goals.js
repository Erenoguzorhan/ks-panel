import useSWR from "swr";
import { useMemo } from "react";

import { fetcher, goalsEndpoints } from "src/lib/goals-axios";

// ----------------------------------------------------------------------

const swrOptions = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  revalidateOnMount: true,
};

// ----------------------------------------------------------------------

export function useGoalsGetGoal(goalId) {
  let url = goalId ? [goalsEndpoints.goal.getGoal] : "";

  url = url && url.map((u) => u.replace(":goalId", goalId));

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      goal: data?.goal,
      goalLoading: isLoading,
      goalError: error,
      goalValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useGoalsListGoals() {
  const url = [goalsEndpoints.goal.listGoals];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.goals || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty: !isLoading && !isValidating && !data?.goals?.length,
    }),
    [data?.goals, error, isLoading, isValidating],
  );

  return memoizedValue;
}
