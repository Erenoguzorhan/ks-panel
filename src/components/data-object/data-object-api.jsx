import { lazy } from "react";

import { useDataObjectContext } from "../nav-section/data/context/index.js";

const HealthDataGetHealthEntryApiPage = lazy(
  () => import("src/pages/dashboard/healthdata/healthentry/gethealthentry-api"),
);

const HealthDataCreateHealthEntryApiPage = lazy(
  () =>
    import("src/pages/dashboard/healthdata/healthentry/createhealthentry-api"),
);

const HealthDataUpdateHealthEntryApiPage = lazy(
  () =>
    import("src/pages/dashboard/healthdata/healthentry/updatehealthentry-api"),
);

const HealthDataDeleteHealthEntryApiPage = lazy(
  () =>
    import("src/pages/dashboard/healthdata/healthentry/deletehealthentry-api"),
);

const HealthDataListHealthEntriesApiPage = lazy(
  () =>
    import("src/pages/dashboard/healthdata/healthentry/listhealthentries-api"),
);

const GoalsGetGoalApiPage = lazy(
  () => import("src/pages/dashboard/goals/goal/getgoal-api"),
);

const GoalsCreateGoalApiPage = lazy(
  () => import("src/pages/dashboard/goals/goal/creategoal-api"),
);

const GoalsUpdateGoalApiPage = lazy(
  () => import("src/pages/dashboard/goals/goal/updategoal-api"),
);

const GoalsDeleteGoalApiPage = lazy(
  () => import("src/pages/dashboard/goals/goal/deletegoal-api"),
);

const GoalsListGoalsApiPage = lazy(
  () => import("src/pages/dashboard/goals/goal/listgoals-api"),
);

const RemindersGetReminderApiPage = lazy(
  () => import("src/pages/dashboard/reminders/reminder/getreminder-api"),
);

const RemindersCreateReminderApiPage = lazy(
  () => import("src/pages/dashboard/reminders/reminder/createreminder-api"),
);

const RemindersUpdateReminderApiPage = lazy(
  () => import("src/pages/dashboard/reminders/reminder/updatereminder-api"),
);

const RemindersDeleteReminderApiPage = lazy(
  () => import("src/pages/dashboard/reminders/reminder/deletereminder-api"),
);

const RemindersListRemindersApiPage = lazy(
  () => import("src/pages/dashboard/reminders/reminder/listreminders-api"),
);

const WeeklySummaryGetWeeklySummaryApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/weeklysummary/weeklysummary/getweeklysummary-api"
    ),
);

const WeeklySummaryCreateWeeklySummaryApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/weeklysummary/weeklysummary/createweeklysummary-api"
    ),
);

const WeeklySummaryUpdateWeeklySummaryApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/weeklysummary/weeklysummary/updateweeklysummary-api"
    ),
);

const WeeklySummaryDeleteWeeklySummaryApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/weeklysummary/weeklysummary/deleteweeklysummary-api"
    ),
);

const WeeklySummaryListWeeklySummariesApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/weeklysummary/weeklysummary/listweeklysummaries-api"
    ),
);

const LocalizationGetUserLanguagePreferenceApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/userlanguagepreference/getuserlanguagepreference-api"
    ),
);

const LocalizationCreateUserLanguagePreferenceApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/userlanguagepreference/createuserlanguagepreference-api"
    ),
);

const LocalizationUpdateUserLanguagePreferenceApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/userlanguagepreference/updateuserlanguagepreference-api"
    ),
);

const LocalizationDeleteUserLanguagePreferenceApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/userlanguagepreference/deleteuserlanguagepreference-api"
    ),
);

const LocalizationListUserLanguagePreferencesApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/userlanguagepreference/listuserlanguagepreferences-api"
    ),
);

const LocalizationGetActiveLanguageApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/activelanguage/getactivelanguage-api"
    ),
);

const LocalizationCreateActiveLanguageApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/activelanguage/createactivelanguage-api"
    ),
);

const LocalizationUpdateActiveLanguageApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/activelanguage/updateactivelanguage-api"
    ),
);

const LocalizationDeleteActiveLanguageApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/activelanguage/deleteactivelanguage-api"
    ),
);

const LocalizationListActiveLanguagesApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/activelanguage/listactivelanguages-api"
    ),
);

const LocalizationGetLocalizationComplianceAuditApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/localizationcomplianceaudit/getlocalizationcomplianceaudit-api"
    ),
);

const LocalizationCreateLocalizationComplianceAuditApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/localizationcomplianceaudit/createlocalizationcomplianceaudit-api"
    ),
);

const LocalizationUpdateLocalizationComplianceAuditApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/localizationcomplianceaudit/updatelocalizationcomplianceaudit-api"
    ),
);

const LocalizationDeleteLocalizationComplianceAuditApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/localizationcomplianceaudit/deletelocalizationcomplianceaudit-api"
    ),
);

const LocalizationListLocalizationComplianceAuditsApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/localization/localizationcomplianceaudit/listlocalizationcomplianceaudits-api"
    ),
);

const AdminGetRegistrationPolicyApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/admin/registrationpolicy/getregistrationpolicy-api"
    ),
);

const AdminCreateRegistrationPolicyApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/admin/registrationpolicy/createregistrationpolicy-api"
    ),
);

const AdminUpdateRegistrationPolicyApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/admin/registrationpolicy/updateregistrationpolicy-api"
    ),
);

const AdminDeleteRegistrationPolicyApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/admin/registrationpolicy/deleteregistrationpolicy-api"
    ),
);

const AdminGetInvitationApiPage = lazy(
  () => import("src/pages/dashboard/admin/invitation/getinvitation-api"),
);

const AdminCreateInvitationApiPage = lazy(
  () => import("src/pages/dashboard/admin/invitation/createinvitation-api"),
);

const AdminUpdateInvitationApiPage = lazy(
  () => import("src/pages/dashboard/admin/invitation/updateinvitation-api"),
);

const AdminDeleteInvitationApiPage = lazy(
  () => import("src/pages/dashboard/admin/invitation/deleteinvitation-api"),
);

const AdminListInvitationsApiPage = lazy(
  () => import("src/pages/dashboard/admin/invitation/listinvitations-api"),
);

const AdminGetUserRateLimitApiPage = lazy(
  () => import("src/pages/dashboard/admin/userratelimit/getuserratelimit-api"),
);

const AdminCreateUserRateLimitApiPage = lazy(
  () =>
    import("src/pages/dashboard/admin/userratelimit/createuserratelimit-api"),
);

const AdminUpdateUserRateLimitApiPage = lazy(
  () =>
    import("src/pages/dashboard/admin/userratelimit/updateuserratelimit-api"),
);

const AdminDeleteUserRateLimitApiPage = lazy(
  () =>
    import("src/pages/dashboard/admin/userratelimit/deleteuserratelimit-api"),
);

const AdminListUserRateLimitsApiPage = lazy(
  () =>
    import("src/pages/dashboard/admin/userratelimit/listuserratelimits-api"),
);

const AdminGetComplianceAuditApiPage = lazy(
  () =>
    import("src/pages/dashboard/admin/complianceaudit/getcomplianceaudit-api"),
);

const AdminCreateComplianceAuditApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/admin/complianceaudit/createcomplianceaudit-api"
    ),
);

const AdminUpdateComplianceAuditApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/admin/complianceaudit/updatecomplianceaudit-api"
    ),
);

const AdminDeleteComplianceAuditApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/admin/complianceaudit/deletecomplianceaudit-api"
    ),
);

const AdminListComplianceAuditsApiPage = lazy(
  () =>
    import(
      "src/pages/dashboard/admin/complianceaudit/listcomplianceaudits-api"
    ),
);

const AuthRegisterUserApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/registeruser-api"),
);

const AuthUpdateUserApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/updateuser-api"),
);

const AuthDeleteUserApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/deleteuser-api"),
);

const AuthUpdateUserRoleApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/updateuserrole-api"),
);

const AuthUpdatePasswordApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/updatepassword-api"),
);

const AuthGetUserApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/getuser-api"),
);

const AuthListUsersApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/listusers-api"),
);

const APIComponents = {
  HealthDataGetHealthEntryApiPage: <HealthDataGetHealthEntryApiPage />,

  HealthDataCreateHealthEntryApiPage: <HealthDataCreateHealthEntryApiPage />,

  HealthDataUpdateHealthEntryApiPage: <HealthDataUpdateHealthEntryApiPage />,

  HealthDataDeleteHealthEntryApiPage: <HealthDataDeleteHealthEntryApiPage />,

  HealthDataListHealthEntriesApiPage: <HealthDataListHealthEntriesApiPage />,

  GoalsGetGoalApiPage: <GoalsGetGoalApiPage />,

  GoalsCreateGoalApiPage: <GoalsCreateGoalApiPage />,

  GoalsUpdateGoalApiPage: <GoalsUpdateGoalApiPage />,

  GoalsDeleteGoalApiPage: <GoalsDeleteGoalApiPage />,

  GoalsListGoalsApiPage: <GoalsListGoalsApiPage />,

  RemindersGetReminderApiPage: <RemindersGetReminderApiPage />,

  RemindersCreateReminderApiPage: <RemindersCreateReminderApiPage />,

  RemindersUpdateReminderApiPage: <RemindersUpdateReminderApiPage />,

  RemindersDeleteReminderApiPage: <RemindersDeleteReminderApiPage />,

  RemindersListRemindersApiPage: <RemindersListRemindersApiPage />,

  WeeklySummaryGetWeeklySummaryApiPage: (
    <WeeklySummaryGetWeeklySummaryApiPage />
  ),

  WeeklySummaryCreateWeeklySummaryApiPage: (
    <WeeklySummaryCreateWeeklySummaryApiPage />
  ),

  WeeklySummaryUpdateWeeklySummaryApiPage: (
    <WeeklySummaryUpdateWeeklySummaryApiPage />
  ),

  WeeklySummaryDeleteWeeklySummaryApiPage: (
    <WeeklySummaryDeleteWeeklySummaryApiPage />
  ),

  WeeklySummaryListWeeklySummariesApiPage: (
    <WeeklySummaryListWeeklySummariesApiPage />
  ),

  LocalizationGetUserLanguagePreferenceApiPage: (
    <LocalizationGetUserLanguagePreferenceApiPage />
  ),

  LocalizationCreateUserLanguagePreferenceApiPage: (
    <LocalizationCreateUserLanguagePreferenceApiPage />
  ),

  LocalizationUpdateUserLanguagePreferenceApiPage: (
    <LocalizationUpdateUserLanguagePreferenceApiPage />
  ),

  LocalizationDeleteUserLanguagePreferenceApiPage: (
    <LocalizationDeleteUserLanguagePreferenceApiPage />
  ),

  LocalizationListUserLanguagePreferencesApiPage: (
    <LocalizationListUserLanguagePreferencesApiPage />
  ),

  LocalizationGetActiveLanguageApiPage: (
    <LocalizationGetActiveLanguageApiPage />
  ),

  LocalizationCreateActiveLanguageApiPage: (
    <LocalizationCreateActiveLanguageApiPage />
  ),

  LocalizationUpdateActiveLanguageApiPage: (
    <LocalizationUpdateActiveLanguageApiPage />
  ),

  LocalizationDeleteActiveLanguageApiPage: (
    <LocalizationDeleteActiveLanguageApiPage />
  ),

  LocalizationListActiveLanguagesApiPage: (
    <LocalizationListActiveLanguagesApiPage />
  ),

  LocalizationGetLocalizationComplianceAuditApiPage: (
    <LocalizationGetLocalizationComplianceAuditApiPage />
  ),

  LocalizationCreateLocalizationComplianceAuditApiPage: (
    <LocalizationCreateLocalizationComplianceAuditApiPage />
  ),

  LocalizationUpdateLocalizationComplianceAuditApiPage: (
    <LocalizationUpdateLocalizationComplianceAuditApiPage />
  ),

  LocalizationDeleteLocalizationComplianceAuditApiPage: (
    <LocalizationDeleteLocalizationComplianceAuditApiPage />
  ),

  LocalizationListLocalizationComplianceAuditsApiPage: (
    <LocalizationListLocalizationComplianceAuditsApiPage />
  ),

  AdminGetRegistrationPolicyApiPage: <AdminGetRegistrationPolicyApiPage />,

  AdminCreateRegistrationPolicyApiPage: (
    <AdminCreateRegistrationPolicyApiPage />
  ),

  AdminUpdateRegistrationPolicyApiPage: (
    <AdminUpdateRegistrationPolicyApiPage />
  ),

  AdminDeleteRegistrationPolicyApiPage: (
    <AdminDeleteRegistrationPolicyApiPage />
  ),

  AdminGetInvitationApiPage: <AdminGetInvitationApiPage />,

  AdminCreateInvitationApiPage: <AdminCreateInvitationApiPage />,

  AdminUpdateInvitationApiPage: <AdminUpdateInvitationApiPage />,

  AdminDeleteInvitationApiPage: <AdminDeleteInvitationApiPage />,

  AdminListInvitationsApiPage: <AdminListInvitationsApiPage />,

  AdminGetUserRateLimitApiPage: <AdminGetUserRateLimitApiPage />,

  AdminCreateUserRateLimitApiPage: <AdminCreateUserRateLimitApiPage />,

  AdminUpdateUserRateLimitApiPage: <AdminUpdateUserRateLimitApiPage />,

  AdminDeleteUserRateLimitApiPage: <AdminDeleteUserRateLimitApiPage />,

  AdminListUserRateLimitsApiPage: <AdminListUserRateLimitsApiPage />,

  AdminGetComplianceAuditApiPage: <AdminGetComplianceAuditApiPage />,

  AdminCreateComplianceAuditApiPage: <AdminCreateComplianceAuditApiPage />,

  AdminUpdateComplianceAuditApiPage: <AdminUpdateComplianceAuditApiPage />,

  AdminDeleteComplianceAuditApiPage: <AdminDeleteComplianceAuditApiPage />,

  AdminListComplianceAuditsApiPage: <AdminListComplianceAuditsApiPage />,

  AuthRegisterUserApiPage: <AuthRegisterUserApiPage />,

  AuthUpdateUserApiPage: <AuthUpdateUserApiPage />,

  AuthDeleteUserApiPage: <AuthDeleteUserApiPage />,

  AuthUpdateUserRoleApiPage: <AuthUpdateUserRoleApiPage />,

  AuthUpdatePasswordApiPage: <AuthUpdatePasswordApiPage />,

  AuthGetUserApiPage: <AuthGetUserApiPage />,

  AuthListUsersApiPage: <AuthListUsersApiPage />,
};
export function DataObjectApi() {
  const { state } = useDataObjectContext();

  if (!state.selectedApi) return <h2>{state.name} API</h2>;

  return <>{state.selectedApi && APIComponents[state.selectedApi]}</>;
}
