import { paths } from "src/routes/paths";

export const CONFIG = {
  appName: "Personal Health Tracking App",
  assetsDir: import.meta.env.VITE_ASSETS_DIR ?? "",

  healthDataServiceUrl: import.meta.env.VITE_HEALTHDATA_SERVICE_URL ?? "",

  goalsServiceUrl: import.meta.env.VITE_GOALS_SERVICE_URL ?? "",

  remindersServiceUrl: import.meta.env.VITE_REMINDERS_SERVICE_URL ?? "",

  weeklySummaryServiceUrl: import.meta.env.VITE_WEEKLYSUMMARY_SERVICE_URL ?? "",

  localizationServiceUrl: import.meta.env.VITE_LOCALIZATION_SERVICE_URL ?? "",

  adminServiceUrl: import.meta.env.VITE_ADMIN_SERVICE_URL ?? "",

  authServiceUrl: import.meta.env.VITE_AUTH_SERVICE_URL ?? "",

  auth: {
    skip: false,
    redirectPath: paths.dashboard.root,
  },
};
