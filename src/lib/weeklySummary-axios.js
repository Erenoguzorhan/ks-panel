import axios from "axios";

import { CONFIG } from "src/global-config";

const weeklySummaryAxiosInstance = axios.create({
  baseURL: CONFIG.weeklySummaryServiceUrl,
});

weeklySummaryAxiosInstance.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject(
      (error.response && error.response.data) || "Something went wrong!",
    ),
);

export default weeklySummaryAxiosInstance;

export const fetcher = async (args) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await weeklySummaryAxiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error("Failed to fetch:", error);
    throw error;
  }
};

export const weeklySummaryEndpoints = {
  weeklySummary: {
    getWeeklySummary: "/weeklysummaries/:weeklySummaryId",
    createWeeklySummary: "/weeklysummaries",
    updateWeeklySummary: "/weeklysummaries/:weeklySummaryId",
    deleteWeeklySummary: "/weeklysummaries/:weeklySummaryId",
    listWeeklySummaries: "/weeklysummaries",
  },
};
