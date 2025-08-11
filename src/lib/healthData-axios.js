import axios from "axios";

import { CONFIG } from "src/global-config";

const healthDataAxiosInstance = axios.create({
  baseURL: CONFIG.healthDataServiceUrl,
});

healthDataAxiosInstance.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject(
      (error.response && error.response.data) || "Something went wrong!",
    ),
);

export default healthDataAxiosInstance;

export const fetcher = async (args) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await healthDataAxiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error("Failed to fetch:", error);
    throw error;
  }
};

export const healthDataEndpoints = {
  healthEntry: {
    getHealthEntry: "/healthentries/:healthEntryId",
    createHealthEntry: "/healthentries",
    updateHealthEntry: "/healthentries/:healthEntryId",
    deleteHealthEntry: "/healthentries/:healthEntryId",
    listHealthEntries: "/healthentries",
  },
};
