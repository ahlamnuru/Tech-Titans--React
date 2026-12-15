import { useState } from "react";
import { intialTasks } from "./data";
import type { Task } from "./types";

function App() {

  const [tasks, setTasks] = useState<Task[]>(intialTasks);
  const [newTask, setNewTask] = useState("");
  const taskList = tasks.map(task => (
    <li key={task.id}>
      <h2>{task.title}</h2>
      <p>{task.completed ? "completed": "pending"}</p>
    </li>
  ))
  return (
    <div>
      <h1>My Task Manager</h1>
    </div>
  )
}
export default App;