# Logging Middleware

Reusable frontend logging middleware built using JavaScript and Axios.

---

# Purpose

The middleware sends logs to the evaluation server.

It is used for:
- API logging
- Component logging
- Error logging
- Page logging

---

# Function

Log(stack, level, packageName, message)

---

# Parameters

## stack
frontend

---

## level
- debug
- info
- warn
- error
- fatal

---

## packageName

Frontend:
- api
- component
- hook
- page
- state
- style

Common:
- auth
- config
- middleware
- utils

---

# Example Usage

```javascript
await Log(
  "frontend",
  "info",
  "component",
  "Button clicked"
);