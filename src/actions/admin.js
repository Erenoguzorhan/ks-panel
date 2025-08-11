import useSWR from "swr";
import { useMemo } from "react";

import { fetcher, adminEndpoints } from "src/lib/admin-axios";

// ----------------------------------------------------------------------

const swrOptions = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  revalidateOnMount: true,
};

// ----------------------------------------------------------------------

export function useAdminGetRegistrationPolicy(registrationPolicyId) {
  let url = registrationPolicyId
    ? [adminEndpoints.registrationPolicy.getRegistrationPolicy]
    : "";

  url =
    url &&
    url.map((u) => u.replace(":registrationPolicyId", registrationPolicyId));

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      registrationpolicy: data?.registrationPolicy,
      registrationpolicyLoading: isLoading,
      registrationpolicyError: error,
      registrationpolicyValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useAdminGetInvitation(invitationId) {
  let url = invitationId ? [adminEndpoints.invitation.getInvitation] : "";

  url = url && url.map((u) => u.replace(":invitationId", invitationId));

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      invitation: data?.invitation,
      invitationLoading: isLoading,
      invitationError: error,
      invitationValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useAdminListInvitations() {
  const url = [adminEndpoints.invitation.listInvitations];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.invitations || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty: !isLoading && !isValidating && !data?.invitations?.length,
    }),
    [data?.invitations, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useAdminGetUserRateLimit(userRateLimitId) {
  let url = userRateLimitId
    ? [adminEndpoints.userRateLimit.getUserRateLimit]
    : "";

  url = url && url.map((u) => u.replace(":userRateLimitId", userRateLimitId));

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      userratelimit: data?.userRateLimit,
      userratelimitLoading: isLoading,
      userratelimitError: error,
      userratelimitValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useAdminListUserRateLimits() {
  const url = [adminEndpoints.userRateLimit.listUserRateLimits];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.userratelimits || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty: !isLoading && !isValidating && !data?.userratelimits?.length,
    }),
    [data?.userratelimits, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useAdminGetComplianceAudit(complianceAuditId) {
  let url = complianceAuditId
    ? [adminEndpoints.complianceAudit.getComplianceAudit]
    : "";

  url =
    url && url.map((u) => u.replace(":complianceAuditId", complianceAuditId));

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      complianceaudit: data?.complianceAudit,
      complianceauditLoading: isLoading,
      complianceauditError: error,
      complianceauditValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useAdminListComplianceAudits() {
  const url = [adminEndpoints.complianceAudit.listComplianceAudits];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.complianceaudits || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty:
        !isLoading && !isValidating && !data?.complianceaudits?.length,
    }),
    [data?.complianceaudits, error, isLoading, isValidating],
  );

  return memoizedValue;
}
