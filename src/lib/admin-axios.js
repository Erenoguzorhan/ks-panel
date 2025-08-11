import axios from "axios";

import { CONFIG } from "src/global-config";

const adminAxiosInstance = axios.create({ baseURL: CONFIG.adminServiceUrl });

adminAxiosInstance.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject(
      (error.response && error.response.data) || "Something went wrong!",
    ),
);

export default adminAxiosInstance;

export const fetcher = async (args) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await adminAxiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error("Failed to fetch:", error);
    throw error;
  }
};

export const adminEndpoints = {
  registrationPolicy: {
    getRegistrationPolicy: "/registrationpolicies/:registrationPolicyId",
    createRegistrationPolicy: "/registrationpolicies",
    updateRegistrationPolicy: "/registrationpolicies/:registrationPolicyId",
    deleteRegistrationPolicy: "/registrationpolicies/:registrationPolicyId",
  },

  invitation: {
    getInvitation: "/invitations/:invitationId",
    createInvitation: "/invitations",
    updateInvitation: "/invitations/:invitationId",
    deleteInvitation: "/invitations/:invitationId",
    listInvitations: "/invitations",
  },

  userRateLimit: {
    getUserRateLimit: "/userratelimits/:userRateLimitId",
    createUserRateLimit: "/userratelimits",
    updateUserRateLimit: "/userratelimits/:userRateLimitId",
    deleteUserRateLimit: "/userratelimits/:userRateLimitId",
    listUserRateLimits: "/userratelimits",
  },

  complianceAudit: {
    getComplianceAudit: "/complianceaudits/:complianceAuditId",
    createComplianceAudit: "/complianceaudits",
    updateComplianceAudit: "/complianceaudits/:complianceAuditId",
    deleteComplianceAudit: "/complianceaudits/:complianceAuditId",
    listComplianceAudits: "/complianceaudits",
  },
};
