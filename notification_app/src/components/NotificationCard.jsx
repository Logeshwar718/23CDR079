function NotificationCard({
  notification,
  markAsRead,
  isRead
}) {

  return (

    <div
      className={
        isRead
          ? "card"
          : "card unread"
      }

      onClick={() =>
        markAsRead(notification.id)
      }
    >

      <h3>
        {
          notification.title
          || "No Title"
        }
      </h3>

      <p>
        {
          notification.message
          || "No Message"
        }
      </p>

      <p>
        Type:
        {
          notification.type
          || "Unknown"
        }
      </p>

      {
        !isRead &&
        <span>
          New
        </span>
      }

    </div>
  );
}

export default NotificationCard;