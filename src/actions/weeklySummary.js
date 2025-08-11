import useSWR from "swr";
import { useMemo } from "react";

import { fetcher, weeklySummaryEndpoints } from "src/lib/weeklySummary-axios";

// ----------------------------------------------------------------------

const swrOptions = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  revalidateOnMount: true,
};

// ----------------------------------------------------------------------

export function useWeeklySummaryGetWeeklySummary(weeklySummaryId) {
  let url = weeklySummaryId
    ? [weeklySummaryEndpoints.weeklySummary.getWeeklySummary]
    : "";

  url = url && url.map((u) => u.replace(":weeklySummaryId", weeklySummaryId));

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      weeklysummary: data?.weeklySummary,
      weeklysummaryLoading: isLoading,
      weeklysummaryError: error,
      weeklysummaryValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useWeeklySummaryListWeeklySummaries() {
  const url = [weeklySummaryEndpoints.weeklySummary.listWeeklySummaries];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.weeklysummaries || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty:
        !isLoading && !isValidating && !data?.weeklysummaries?.length,
    }),
    [data?.weeklysummaries, error, isLoading, isValidating],
  );

  return memoizedValue;
}
