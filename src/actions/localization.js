import useSWR from "swr";
import { useMemo } from "react";

import { fetcher, localizationEndpoints } from "src/lib/localization-axios";

// ----------------------------------------------------------------------

const swrOptions = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  revalidateOnMount: true,
};

// ----------------------------------------------------------------------

export function useLocalizationGetUserLanguagePreference(
  userLanguagePreferenceId,
) {
  let url = userLanguagePreferenceId
    ? [localizationEndpoints.userLanguagePreference.getUserLanguagePreference]
    : "";

  url =
    url &&
    url.map((u) =>
      u.replace(":userLanguagePreferenceId", userLanguagePreferenceId),
    );

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      userlanguagepreference: data?.userLanguagePreference,
      userlanguagepreferenceLoading: isLoading,
      userlanguagepreferenceError: error,
      userlanguagepreferenceValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useLocalizationListUserLanguagePreferences() {
  const url = [
    localizationEndpoints.userLanguagePreference.listUserLanguagePreferences,
  ];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.userlanguagepreferences || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty:
        !isLoading && !isValidating && !data?.userlanguagepreferences?.length,
    }),
    [data?.userlanguagepreferences, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useLocalizationGetActiveLanguage(activeLanguageId) {
  let url = activeLanguageId
    ? [localizationEndpoints.activeLanguage.getActiveLanguage]
    : "";

  url = url && url.map((u) => u.replace(":activeLanguageId", activeLanguageId));

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      activelanguage: data?.activeLanguage,
      activelanguageLoading: isLoading,
      activelanguageError: error,
      activelanguageValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useLocalizationListActiveLanguages() {
  const url = [localizationEndpoints.activeLanguage.listActiveLanguages];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.activelanguages || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty:
        !isLoading && !isValidating && !data?.activelanguages?.length,
    }),
    [data?.activelanguages, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useLocalizationGetLocalizationComplianceAudit(
  localizationComplianceAuditId,
) {
  let url = localizationComplianceAuditId
    ? [
        localizationEndpoints.localizationComplianceAudit
          .getLocalizationComplianceAudit,
      ]
    : "";

  url =
    url &&
    url.map((u) =>
      u.replace(
        ":localizationComplianceAuditId",
        localizationComplianceAuditId,
      ),
    );

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      localizationcomplianceaudit: data?.localizationComplianceAudit,
      localizationcomplianceauditLoading: isLoading,
      localizationcomplianceauditError: error,
      localizationcomplianceauditValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useLocalizationListLocalizationComplianceAudits() {
  const url = [
    localizationEndpoints.localizationComplianceAudit
      .listLocalizationComplianceAudits,
  ];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.localizationcomplianceaudits || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty:
        !isLoading &&
        !isValidating &&
        !data?.localizationcomplianceaudits?.length,
    }),
    [data?.localizationcomplianceaudits, error, isLoading, isValidating],
  );

  return memoizedValue;
}
