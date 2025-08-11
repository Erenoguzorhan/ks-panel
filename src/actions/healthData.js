import useSWR from "swr";
import { useMemo } from "react";

import { fetcher, healthDataEndpoints } from "src/lib/healthData-axios";

// ----------------------------------------------------------------------

const swrOptions = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  revalidateOnMount: true,
};

// ----------------------------------------------------------------------

export function useHealthDataGetHealthEntry(healthEntryId) {
  let url = healthEntryId
    ? [healthDataEndpoints.healthEntry.getHealthEntry]
    : "";

  url = url && url.map((u) => u.replace(":healthEntryId", healthEntryId));

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      healthentry: data?.healthEntry,
      healthentryLoading: isLoading,
      healthentryError: error,
      healthentryValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useHealthDataListHealthEntries() {
  const url = [healthDataEndpoints.healthEntry.listHealthEntries];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.healthentries || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty: !isLoading && !isValidating && !data?.healthentries?.length,
    }),
    [data?.healthentries, error, isLoading, isValidating],
  );

  return memoizedValue;
}
