// src/redux/taskSlice.js
import { createSlice } from "@reduxjs/toolkit";

let nextId = 1;

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    list: [],
    filter: "all",
  },
  reducers: {
    addTask: (state, action) => {
      state.list.push({
        id: nextId++,
        description: action.payload,
        isDone: false,
      });
    },
    toggleTask: (state, action) => {
      const task = state.list.find((t) => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    editTask: (state, action) => {
      const { id, newDesc } = action.payload;
      const task = state.list.find((t) => t.id === id);
      if (task) task.description = newDesc;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, setFilter } = taskSlice.actions;
export default taskSlice.reducer;
