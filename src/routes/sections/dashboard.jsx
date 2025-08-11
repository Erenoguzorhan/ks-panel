import { Outlet } from "react-router";
import { lazy, Suspense } from "react";

import { CONFIG } from "src/global-config";
import { DashboardLayout, DataObjectLayout } from "src/layouts/dashboard";

import { LoadingScreen } from "src/components/loading-screen";

import { AuthGuard } from "src/auth/guard";

import { usePathname } from "../hooks";

const IndexPage = lazy(() => import("src/pages/dashboard"));

const HealthDataHealthEntryAppPage = lazy(
  () => import("src/pages/dashboard/healthdata/healthentry"),
);

const GoalsGoalAppPage = lazy(() => import("src/pages/dashboard/goals/goal"));

const RemindersReminderAppPage = lazy(
  () => import("src/pages/dashboard/reminders/reminder"),
);

const WeeklySummaryWeeklySummaryAppPage = lazy(
  () => import("src/pages/dashboard/weeklysummary/weeklysummary"),
);

const LocalizationUserLanguagePreferenceAppPage = lazy(
  () => import("src/pages/dashboard/localization/userlanguagepreference"),
);

const LocalizationActiveLanguageAppPage = lazy(
  () => import("src/pages/dashboard/localization/activelanguage"),
);

const LocalizationLocalizationComplianceAuditAppPage = lazy(
  () => import("src/pages/dashboard/localization/localizationcomplianceaudit"),
);

const AdminRegistrationPolicyAppPage = lazy(
  () => import("src/pages/dashboard/admin/registrationpolicy"),
);

const AdminInvitationAppPage = lazy(
  () => import("src/pages/dashboard/admin/invitation"),
);

const AdminUserRateLimitAppPage = lazy(
  () => import("src/pages/dashboard/admin/userratelimit"),
);

const AdminComplianceAuditAppPage = lazy(
  () => import("src/pages/dashboard/admin/complianceaudit"),
);

const AuthUserAppPage = lazy(() => import("src/pages/dashboard/auth/user"));

function SuspenseOutlet() {
  const pathname = usePathname();
  return (
    <Suspense key={pathname} fallback={<LoadingScreen />}>
      <Outlet />
    </Suspense>
  );
}

const dashboardLayout = () => (
  <DashboardLayout>
    <SuspenseOutlet />
  </DashboardLayout>
);

export const dashboardRoutes = [
  {
    path: "dashboard",
    element: CONFIG.auth.skip ? (
      dashboardLayout()
    ) : (
      <AuthGuard>{dashboardLayout()}</AuthGuard>
    ),
    children: [
      { index: true, element: <IndexPage /> },

      {
        path: "healthData",
        element: <DataObjectLayout />,
        children: [
          {
            index: true,
            element: <HealthDataHealthEntryAppPage />,
          },

          {
            path: "healthEntry",
            element: <HealthDataHealthEntryAppPage />,
          },
        ],
      },

      {
        path: "goals",
        element: <DataObjectLayout />,
        children: [
          {
            index: true,
            element: <GoalsGoalAppPage />,
          },

          {
            path: "goal",
            element: <GoalsGoalAppPage />,
          },
        ],
      },

      {
        path: "reminders",
        element: <DataObjectLayout />,
        children: [
          {
            index: true,
            element: <RemindersReminderAppPage />,
          },

          {
            path: "reminder",
            element: <RemindersReminderAppPage />,
          },
        ],
      },

      {
        path: "weeklySummary",
        element: <DataObjectLayout />,
        children: [
          {
            index: true,
            element: <WeeklySummaryWeeklySummaryAppPage />,
          },

          {
            path: "weeklySummary",
            element: <WeeklySummaryWeeklySummaryAppPage />,
          },
        ],
      },

      {
        path: "localization",
        element: <DataObjectLayout />,
        children: [
          {
            index: true,
            element: <LocalizationUserLanguagePreferenceAppPage />,
          },

          {
            path: "userLanguagePreference",
            element: <LocalizationUserLanguagePreferenceAppPage />,
          },

          {
            path: "activeLanguage",
            element: <LocalizationActiveLanguageAppPage />,
          },

          {
            path: "localizationComplianceAudit",
            element: <LocalizationLocalizationComplianceAuditAppPage />,
          },
        ],
      },

      {
        path: "admin",
        element: <DataObjectLayout />,
        children: [
          {
            index: true,
            element: <AdminRegistrationPolicyAppPage />,
          },

          {
            path: "registrationPolicy",
            element: <AdminRegistrationPolicyAppPage />,
          },

          {
            path: "invitation",
            element: <AdminInvitationAppPage />,
          },

          {
            path: "userRateLimit",
            element: <AdminUserRateLimitAppPage />,
          },

          {
            path: "complianceAudit",
            element: <AdminComplianceAuditAppPage />,
          },
        ],
      },

      {
        path: "auth",
        element: <DataObjectLayout />,
        children: [
          {
            index: true,
            element: <AuthUserAppPage />,
          },

          {
            path: "user",
            element: <AuthUserAppPage />,
          },
        ],
      },
    ],
  },
];
