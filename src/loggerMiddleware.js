// src/loggerMiddleware.js
const loggerMiddleware = (store) => (next) => (action) => {
  const logData = {
    action: action.type,
    payload: action.payload,
    time: new Date().toISOString(),
  };

  // Save logs to localStorage
  let logs = JSON.parse(localStorage.getItem("logs")) || [];
  logs.push(logData);
  localStorage.setItem("logs", JSON.stringify(logs));

  return next(action);
};

export default loggerMiddleware;