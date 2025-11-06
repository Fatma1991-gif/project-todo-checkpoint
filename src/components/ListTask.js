// src/components/ListTask.js
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../redux/taskSlice";

const ListTask = () => {
  const dispatch = useDispatch();
  const { list, filter } = useSelector((state) => state.tasks);

  const filteredTasks =
    filter === "done"
      ? list.filter((t) => t.isDone)
      : filter === "not"
      ? list.filter((t) => !t.isDone)
      : list;

  return (
    <div>
      <div className="filter-buttons">
        <button onClick={() => dispatch(setFilter("all"))}>Toutes</button>
        <button onClick={() => dispatch(setFilter("done"))}>Faite</button>
        <button onClick={() => dispatch(setFilter("not"))}>Non faite</button>
      </div>

      {filteredTasks.length > 0 ? (
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      ) : (
        <p style={{ textAlign: "center" }}>Aucune tâche trouvée.</p>
      )}
    </div>
  );
};

export default ListTask;
