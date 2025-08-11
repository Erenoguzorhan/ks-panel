import axios from "axios";

import { CONFIG } from "src/global-config";

const localizationAxiosInstance = axios.create({
  baseURL: CONFIG.localizationServiceUrl,
});

localizationAxiosInstance.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject(
      (error.response && error.response.data) || "Something went wrong!",
    ),
);

export default localizationAxiosInstance;

export const fetcher = async (args) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await localizationAxiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error("Failed to fetch:", error);
    throw error;
  }
};

export const localizationEndpoints = {
  userLanguagePreference: {
    getUserLanguagePreference:
      "/userlanguagepreferences/:userLanguagePreferenceId",
    createUserLanguagePreference: "/userlanguagepreferences",
    updateUserLanguagePreference:
      "/userlanguagepreferences/:userLanguagePreferenceId",
    deleteUserLanguagePreference:
      "/userlanguagepreferences/:userLanguagePreferenceId",
    listUserLanguagePreferences: "/userlanguagepreferences",
  },

  activeLanguage: {
    getActiveLanguage: "/activelanguages/:activeLanguageId",
    createActiveLanguage: "/activelanguages",
    updateActiveLanguage: "/activelanguages/:activeLanguageId",
    deleteActiveLanguage: "/activelanguages/:activeLanguageId",
    listActiveLanguages: "/activelanguages",
  },

  localizationComplianceAudit: {
    getLocalizationComplianceAudit:
      "/localizationcomplianceaudits/:localizationComplianceAuditId",
    createLocalizationComplianceAudit: "/localizationcomplianceaudits",
    updateLocalizationComplianceAudit:
      "/localizationcomplianceaudits/:localizationComplianceAuditId",
    deleteLocalizationComplianceAudit:
      "/localizationcomplianceaudits/:localizationComplianceAuditId",
    listLocalizationComplianceAudits: "/localizationcomplianceaudits",
  },
};
