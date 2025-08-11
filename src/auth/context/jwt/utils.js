import authAxios from "src/lib/auth-axios";
import goalsAxios from "src/lib/goals-axios";
import adminAxios from "src/lib/admin-axios";
import remindersAxios from "src/lib/reminders-axios";
import healthDataAxios from "src/lib/healthData-axios";
import localizationAxios from "src/lib/localization-axios";
import weeklySummaryAxios from "src/lib/weeklySummary-axios";

import { JWT_STORAGE_KEY } from "./constant";

export function jwtDecode(token) {
  try {
    if (!token) return null;

    const parts = token.split(".");
    if (parts.length < 2) {
      throw new Error("Invalid token!");
    }

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(base64));

    return decoded;
  } catch (error) {
    console.error("Error decoding token:", error);
    throw error;
  }
}

export function isValidToken(accessToken) {
  if (!accessToken) {
    return false;
  }

  try {
    return jwtDecode(accessToken);
  } catch (error) {
    console.error("Error during token validation:", error);
    return false;
  }
}

export async function setSession(accessToken) {
  try {
    if (accessToken) {
      sessionStorage.setItem(JWT_STORAGE_KEY, accessToken);

      healthDataAxios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

      goalsAxios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

      remindersAxios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

      weeklySummaryAxios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

      localizationAxios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

      adminAxios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

      authAxios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

      const decodedToken = jwtDecode(accessToken);

      if (!decodedToken) {
        throw new Error("Invalid access token!");
      }
      return decodedToken;
    } else {
      sessionStorage.removeItem(JWT_STORAGE_KEY);

      delete healthDataAxios.defaults.headers.common.Authorization;

      delete goalsAxios.defaults.headers.common.Authorization;

      delete remindersAxios.defaults.headers.common.Authorization;

      delete weeklySummaryAxios.defaults.headers.common.Authorization;

      delete localizationAxios.defaults.headers.common.Authorization;

      delete adminAxios.defaults.headers.common.Authorization;

      delete authAxios.defaults.headers.common.Authorization;

      return null;
    }
  } catch (error) {
    console.error("Error during set session:", error);
    throw error;
  }
}
