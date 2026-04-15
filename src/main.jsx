import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// eslint-disable-next-line react-refresh/only-export-components
const DATA = [
  {
    id: "todo-0",
    title: "Eat",
    author: "Alice",
    completed: true,
    tags: ["health", "daily"],
  },
  {
    id: "todo-1",
    title: "Sleep",
    author: "Bob",
    completed: false,
    tags: ["rest"],
  },
  {
    id: "todo-2",
    title: "Repeat",
    author: "Alice",
    completed: false,
    tags: [],
  },
];

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App tasks={DATA} />
  </React.StrictMode>
);