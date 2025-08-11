import axios from "axios";

import { CONFIG } from "src/global-config";

const remindersAxiosInstance = axios.create({
  baseURL: CONFIG.remindersServiceUrl,
});

remindersAxiosInstance.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject(
      (error.response && error.response.data) || "Something went wrong!",
    ),
);

export default remindersAxiosInstance;

export const fetcher = async (args) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await remindersAxiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error("Failed to fetch:", error);
    throw error;
  }
};

export const remindersEndpoints = {
  reminder: {
    getReminder: "/reminders/:reminderId",
    createReminder: "/reminders",
    updateReminder: "/reminders/:reminderId",
    deleteReminder: "/reminders/:reminderId",
    listReminders: "/reminders",
  },
};
