import { useEffect, useState }
from "react";

import "./styles/style.css";

import { fetchNotifications }
from "./api/notificationApi";

import NotificationCard
from "./components/NotificationCard";

import { sortNotifications }
from "./utils/prioritySort";

import { Log }
from "./middleware/logger";

function App() {

  const [notifications,
    setNotifications] = useState([]);

  const [filter,
    setFilter] = useState("All");

  const [currentPage,
    setCurrentPage] = useState(1);

  const [readNotifications,
    setReadNotifications] = useState([]);

  const [loading,
    setLoading] = useState(true);

  const [error,
    setError] = useState("");

  const notificationsPerPage = 5;

  useEffect(() => {

    loadNotifications();

    const saved =
      JSON.parse(
        localStorage.getItem(
          "readNotifications"
        )
      ) || [];

    setReadNotifications(saved);

  }, []);

  const loadNotifications =
  async () => {

    try {

      setLoading(true);

      await Log(
        "frontend",
        "info",
        "page",
        "Loading notifications"
      );

      const data =
        await fetchNotifications();

      const sorted =
        sortNotifications(data);

      setNotifications(sorted);

    } catch (err) {

      setError(
        "Failed to load notifications"
      );

      await Log(
        "frontend",
        "error",
        "page",
        "Notification loading failed"
      );

    } finally {

      setLoading(false);
    }
  };

  const markAsRead = (id) => {

    if (
      !readNotifications.includes(id)
    ) {

      const updated = [
        ...readNotifications,
        id
      ];

      setReadNotifications(updated);

      localStorage.setItem(
        "readNotifications",
        JSON.stringify(updated)
      );
    }
  };

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter(
          (item) =>
            item.type === filter
        );

  const topNotifications =
    notifications.slice(0, 10);

  const lastIndex =
    currentPage *
    notificationsPerPage;

  const firstIndex =
    lastIndex -
    notificationsPerPage;

  const currentNotifications =
    filteredNotifications.slice(
      firstIndex,
      lastIndex
    );

  const totalPages =
    Math.ceil(
      filteredNotifications.length /
      notificationsPerPage
    );

  if (loading) {

    return (
      <h2>
        Loading notifications...
      </h2>
    );
  }

  if (error) {

    return (
      <h2>
        {error}
      </h2>
    );
  }

  return (

    <div className="container">

      <h1>
        Campus Notifications
      </h1>

      <h2>
        Priority Inbox
      </h2>

      {
        topNotifications.length === 0
        ? (
          <p>
            No priority notifications
          </p>
        )
        : (
          topNotifications.map(
            (notification, index) => (

            <NotificationCard
              key={index}
              notification={notification}
              markAsRead={
                markAsRead
              }
              isRead={
                readNotifications.includes(
                  notification.id
                )
              }
            />
          ))
        )
      }

      <select
        value={filter}
        onChange={(e) =>
          setFilter(e.target.value)
        }
      >

        <option value="All">
          All
        </option>

        <option value="Placement">
          Placement
        </option>

        <option value="Result">
          Result
        </option>

        <option value="Event">
          Event
        </option>

      </select>

      {
        currentNotifications.length === 0
        ? (
          <p>
            No notifications found
          </p>
        )
        : (
          currentNotifications.map(
            (
              notification,
              index
            ) => (

            <NotificationCard
              key={index}
              notification={notification}
              markAsRead={
                markAsRead
              }
              isRead={
                readNotifications.includes(
                  notification.id
                )
              }
            />
          ))
        )
      }

      <div>

        {
          Array.from(
            { length: totalPages },
            (_, index) => (

            <button
              key={index}

              onClick={() =>
                setCurrentPage(
                  index + 1
                )
              }
            >
              {index + 1}
            </button>
          ))
        }

      </div>

    </div>
  );
}

export default App;