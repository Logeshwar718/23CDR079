import axios from "axios";

import {
  BASE_URL,
  TOKEN
} from "../config/config";

import { Log }
from "../middleware/logger";

export const fetchNotifications =
async () => {

  try {

    await Log(
      "frontend",
      "info",
      "api",
      "Fetching notifications"
    );

    const response =
      await axios.get(
        `${BASE_URL}/notifications`,
        {
          headers: {
            Authorization:
              `Bearer ${TOKEN}`,
          },
        }
      );

    return (
      response.data.notifications || []
    );

  } catch (error) {

    await Log(
      "frontend",
      "error",
      "api",
      "Failed to fetch notifications"
    );

    console.error(error);

    return [];
  }
};