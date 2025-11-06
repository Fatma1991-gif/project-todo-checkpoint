// src/App.js
import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store"; // 👈 dossier redux
import AddTask from "./components/AddTask"; // 👈 dossier components
import ListTask from "./components/ListTask";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <div className="todo-container">
        <h1>📝 ToDo App - Redux Toolkit</h1>
        <AddTask />
        <ListTask />
      </div>
    </Provider>
  );
}

export default App;
