const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const sortNotifications =
(notifications) => {

  return notifications.sort(
    (a, b) => {

      if (
        priorityMap[b.type] !==
        priorityMap[a.type]
      ) {

        return (
          priorityMap[b.type] -
          priorityMap[a.type]
        );
      }

      return (
        new Date(b.timestamp) -
        new Date(a.timestamp)
      );
    }
  );
};