import axios from "axios";

const BASE_URL =
"http://4.224.186.213/evaluation-service";

const TOKEN =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJsb2dlc2h3YXJrcy4yM2NzZEBrb25ndS5lZHUiLCJleHAiOjE3NzkwODE4MjMsImlhdCI6MTc3OTA4MDkyMywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjNmMDAyOWMxLTc0ZWEtNGEzMS1hNTQxLWExMzhjOTJhMzI4OCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImxvZ2VzaHdhciBrIHMiLCJzdWIiOiI3MzZmMTIxZi02ZDljLTRiYTctOWQzMS01NjhiMzdmZmZlMTIifSwiZW1haWwiOiJsb2dlc2h3YXJrcy4yM2NzZEBrb25ndS5lZHUiLCJuYW1lIjoibG9nZXNod2FyIGsgcyIsInJvbGxObyI6IjIzY2RyMDc5IiwiYWNjZXNzQ29kZSI6IlJ5WkJjeSIsImNsaWVudElEIjoiNzM2ZjEyMWYtNmQ5Yy00YmE3LTlkMzEtNTY4YjM3ZmZmZTEyIiwiY2xpZW50U2VjcmV0IjoiUWF1Q0ZYaEVOZUJocUZ0UiJ9.fHlKH63dxxXPl6A1v0vP3H2A-QjRTOCHRUeMgbKvJzY";

export const Log = async (
  stack,
  level,
  packageName,
  message
) => {

  try {

    const response =
      await axios.post(
        `${BASE_URL}/logs`,
        {
          stack,
          level,
          package: packageName,
          message,
        },
        {
          headers: {
            Authorization:
              `Bearer ${TOKEN}`,
          },
        }
      );

    return response.data;

  } catch (error) {

    console.error(error);
  }
};