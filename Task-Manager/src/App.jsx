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
    setTasks((previousTasks) => [...previousTasks, newTaskObject]);
    setNewTask("");
  }

  function handleToggleTask(id) {
    setTasks(previousTasks => 
      previousTasks.map(task =>{
        return (
        task.id === id 
        ? {...task, completed: !task.completed} : task
        )
      }
    ))
  }

  function handleDeleteTask(id) {
    setTasks(previousTasks => previousTasks.filter(task => task.id !== id));
  }
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const taskList = tasks.map((task) => (
    <li key={task.id}>
      <h2>{task.title}</h2>
      <p>{task.completed ? "completed" : "pending"}</p>
      <button onClick={() => handleToggleTask(task.id)}>
        {task.completed ? "Mark as Pending" : "Mark as Completed"}
      </button>
      <button onClick={() => handleDeleteTask(task.id)}>Delete</button> 
      <input type="checkbox" checked={task.completed} onChange={() => handleToggleTask(task.id)} />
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
