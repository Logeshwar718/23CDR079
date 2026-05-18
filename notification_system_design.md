# Campus Notification System Design

## Project Overview

This project is a frontend notification dashboard built using React.

The application fetches notifications from the server, displays them to users, and prioritizes important notifications.

A reusable logging middleware is also implemented to send logs to the evaluation logging server.

---

# Technologies Used

- React
- Axios
- JavaScript
- CSS
- Logging Middleware

---

# Folder Structure

Afformed/

├── logging_middleware/

├── notification_app_fe/

│ ├── src/

│ │ ├── api/

│ │ ├── components/

│ │ ├── config/

│ │ ├── middleware/

│ │ ├── styles/

│ │ ├── utils/

│ │ └── App.jsx

├── notification_system_design.md

---

# Application Flow

User Opens Application

↓

Frontend Fetches Notifications

↓

Notifications are Sorted by Priority

↓

Notifications Displayed in UI

↓

User Actions are Logged

↓

Logs Sent to Logging API

---

# Notification Priority Logic

Priority Order:

1. Placement
2. Result
3. Event

Latest notifications are shown first within same category.

---

# Features Implemented

- Fetch notifications
- Display notifications
- Priority inbox
- Filter notifications
- Pagination
- Read and unread notifications
- Responsive design
- Logging middleware integration
- Error handling

---

# Logging Middleware

The middleware sends logs to the evaluation logging API.

Logs include:

- stack
- level
- package
- message

Middleware is reusable across components and API calls.

---

# Error Handling

Try-catch blocks are used for:

- API requests
- Logging failures
- Notification loading

---

# Responsive Design

Media queries are used for mobile responsiveness.

The UI works on:
- Desktop
- Mobile devices