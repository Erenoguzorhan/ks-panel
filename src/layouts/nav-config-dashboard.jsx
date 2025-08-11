import { paths } from "src/routes/paths";

import { CONFIG } from "src/global-config";

import { SvgColor } from "src/components/svg-color";

// ----------------------------------------------------------------------

const icon = (name) => (
  <SvgColor src={`${CONFIG.assetsDir}/assets/icons/navbar/${name}.svg`} />
);

const ICONS = {
  folder: icon("ic-folder"),
  dashboard: icon("ic-dashboard"),
};

// ----------------------------------------------------------------------

export const navData = [
  {
    items: [
      {
        title: "Admin Panel",
        path: paths.dashboard.root,
        icon: ICONS.dashboard,
      },
    ],
  },
  {
    subheader: "Modules",
    items: [
      {
        title: "HealthData Module",
        path: paths.dashboard.healthData.root,
        icon: ICONS.folder,

        children: [
          {
            title: "HealthEntry Data",
            path: paths.dashboard.healthData.healthEntry,
          },
        ],
      },

      {
        title: "Goals Module",
        path: paths.dashboard.goals.root,
        icon: ICONS.folder,

        children: [
          {
            title: "Goal Data",
            path: paths.dashboard.goals.goal,
          },
        ],
      },

      {
        title: "Reminders Module",
        path: paths.dashboard.reminders.root,
        icon: ICONS.folder,

        children: [
          {
            title: "Reminder Data",
            path: paths.dashboard.reminders.reminder,
          },
        ],
      },

      {
        title: "WeeklySummary Module",
        path: paths.dashboard.weeklySummary.root,
        icon: ICONS.folder,

        children: [
          {
            title: "WeeklySummary Data",
            path: paths.dashboard.weeklySummary.weeklySummary,
          },
        ],
      },

      {
        title: "Localization Module",
        path: paths.dashboard.localization.root,
        icon: ICONS.folder,

        children: [
          {
            title: "UserLanguagePreference Data",
            path: paths.dashboard.localization.userLanguagePreference,
          },

          {
            title: "ActiveLanguage Data",
            path: paths.dashboard.localization.activeLanguage,
          },

          {
            title: "LocalizationComplianceAudit Data",
            path: paths.dashboard.localization.localizationComplianceAudit,
          },
        ],
      },

      {
        title: "Admin Module",
        path: paths.dashboard.admin.root,
        icon: ICONS.folder,

        children: [
          {
            title: "RegistrationPolicy Data",
            path: paths.dashboard.admin.registrationPolicy,
          },

          {
            title: "Invitation Data",
            path: paths.dashboard.admin.invitation,
          },

          {
            title: "UserRateLimit Data",
            path: paths.dashboard.admin.userRateLimit,
          },

          {
            title: "ComplianceAudit Data",
            path: paths.dashboard.admin.complianceAudit,
          },
        ],
      },

      {
        title: "Auth Module",
        path: paths.dashboard.auth.root,
        icon: ICONS.folder,

        children: [
          {
            title: "User Data",
            path: paths.dashboard.auth.user,
          },
        ],
      },
    ],
  },
];
