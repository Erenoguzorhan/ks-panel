const ROOTS = {
  AUTH: "/auth",
  DASHBOARD: "/dashboard",
};

export const paths = {
  auth: {
    login: `/`,
  },

  dashboard: {
    root: ROOTS.DASHBOARD,

    healthData: {
      root: `${ROOTS.DASHBOARD}/healthData`,

      healthEntry: `${ROOTS.DASHBOARD}/healthData/healthEntry`,
    },

    goals: {
      root: `${ROOTS.DASHBOARD}/goals`,

      goal: `${ROOTS.DASHBOARD}/goals/goal`,
    },

    reminders: {
      root: `${ROOTS.DASHBOARD}/reminders`,

      reminder: `${ROOTS.DASHBOARD}/reminders/reminder`,
    },

    weeklySummary: {
      root: `${ROOTS.DASHBOARD}/weeklySummary`,

      weeklySummary: `${ROOTS.DASHBOARD}/weeklySummary/weeklySummary`,
    },

    localization: {
      root: `${ROOTS.DASHBOARD}/localization`,

      userLanguagePreference: `${ROOTS.DASHBOARD}/localization/userLanguagePreference`,

      activeLanguage: `${ROOTS.DASHBOARD}/localization/activeLanguage`,

      localizationComplianceAudit: `${ROOTS.DASHBOARD}/localization/localizationComplianceAudit`,
    },

    admin: {
      root: `${ROOTS.DASHBOARD}/admin`,

      registrationPolicy: `${ROOTS.DASHBOARD}/admin/registrationPolicy`,

      invitation: `${ROOTS.DASHBOARD}/admin/invitation`,

      userRateLimit: `${ROOTS.DASHBOARD}/admin/userRateLimit`,

      complianceAudit: `${ROOTS.DASHBOARD}/admin/complianceAudit`,
    },

    auth: {
      root: `${ROOTS.DASHBOARD}/auth`,

      user: `${ROOTS.DASHBOARD}/auth/user`,
    },
  },
};
