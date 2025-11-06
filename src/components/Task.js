// src/components/Task.js
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/taskSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleEdit = () => {
    if (editMode && newDesc.trim() !== "") {
      dispatch(editTask({ id: task.id, newDesc }));
    }
    setEditMode(!editMode);
  };

  return (
    <div className={`task-card ${task.isDone ? "done" : ""}`}>
      {editMode ? (
        <input
          type="text"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
        />
      ) : (
        <span>{task.description}</span>
      )}

      <div className="task-buttons">
        <button
          className="done-btn"
          onClick={() => dispatch(toggleTask(task.id))}
        >
          {task.isDone ? "Annuler" : "Fait"}
        </button>
        <button className="edit-btn" onClick={handleEdit}>
          {editMode ? "Sauver" : "Modifier"}
        </button>
      </div>
    </div>
  );
};

export default Task;
