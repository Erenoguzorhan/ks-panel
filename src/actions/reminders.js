import useSWR from "swr";
import { useMemo } from "react";

import { fetcher, remindersEndpoints } from "src/lib/reminders-axios";

// ----------------------------------------------------------------------

const swrOptions = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  revalidateOnMount: true,
};

// ----------------------------------------------------------------------

export function useRemindersGetReminder(reminderId) {
  let url = reminderId ? [remindersEndpoints.reminder.getReminder] : "";

  url = url && url.map((u) => u.replace(":reminderId", reminderId));

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      reminder: data?.reminder,
      reminderLoading: isLoading,
      reminderError: error,
      reminderValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useRemindersListReminders() {
  const url = [remindersEndpoints.reminder.listReminders];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.reminders || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty: !isLoading && !isValidating && !data?.reminders?.length,
    }),
    [data?.reminders, error, isLoading, isValidating],
  );

  return memoizedValue;
}
