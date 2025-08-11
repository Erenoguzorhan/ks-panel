import axios from "axios";

import { CONFIG } from "src/global-config";

const goalsAxiosInstance = axios.create({ baseURL: CONFIG.goalsServiceUrl });

goalsAxiosInstance.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject(
      (error.response && error.response.data) || "Something went wrong!",
    ),
);

export default goalsAxiosInstance;

export const fetcher = async (args) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await goalsAxiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error("Failed to fetch:", error);
    throw error;
  }
};

export const goalsEndpoints = {
  goal: {
    getGoal: "/goals/:goalId",
    createGoal: "/goals",
    updateGoal: "/goals/:goalId",
    deleteGoal: "/goals/:goalId",
    listGoals: "/goals",
  },
};
