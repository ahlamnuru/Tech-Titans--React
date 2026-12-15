import { useState } from "react";
import { initialTasks } from "./data";

function App() {
  function handleAddTask(event) {
    event.preventDefault();
    const trimmedTask = newTask.trim();
    if (trimmedTask === "") {
      return;
    }
    const newTaskObject = {
      id: Date.now(),
      title: trimmedTask,
      completed: false,
    };
    setTasks(previousTasks => [
      ...previousTasks,
      newTaskObject
    ])
    setNewTask("");
  }

  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const taskList = tasks.map((task) => (
    <li key={task.id}>
      <h2>{task.title}</h2>
      <p>{task.completed ? "completed" : "pending"}</p>
    </li>
  ));
  return (
    <div>
      <h1>My Task Manager</h1>
      <form onSubmit={handleAddTask}>
        <input
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="Enter a task"
        />
        <button type="submit">Add Task</button>
      </form>
      <ul>{taskList}</ul>
    </div>
  );
}

export default App;
