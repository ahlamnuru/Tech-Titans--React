
import { useEffect, useRef, useState } from "react";
import { initialTasks } from "./data";
import TaskList from "../components/TaskList";

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");

  const inputRef = useRef(null);
  const nextId = useRef(
    Math.max(...initialTasks.map((task) => task.id)) + 1
  );

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  function handleAddTask(event) {
    event.preventDefault();

    const trimmedTask = newTask.trim();

    if (trimmedTask === "") {
      return;
    }

    const newTaskObject = {
      id: nextId.current++,
      title: trimmedTask,
      completed: false,
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTaskObject,
    ]);

    setNewTask("");
    inputRef.current.focus();
  }

  function handleDeleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  function handleToggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  return (
    <div>
      <h1>My Task Manager</h1>

      <form onSubmit={handleAddTask}>
        <input
          ref={inputRef}
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="Enter a task"
        />

        <button type="submit">Add Task</button>
      </form>

      <TaskList
        tasks={tasks}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}

export default App;
