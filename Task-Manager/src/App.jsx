import { useState } from "react";
import { initialTasks } from "./data";
import { useRef } from "react";
import { useEffect } from "react";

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
    inputRef.current.focus();
  }

  function handleDeleteTask(id) {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));
  }
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  function handleToggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) => {
        return task.id === id ? { ...task, completed: !task.completed } : task;
      }),
    );
  }

const TaskRenderer = ({ task, render }) => {
  return <li>{render(task)}</li>;
};
  const taskList = tasks.map((task) => (
      <TaskRenderer key={task.id} task={task} render={(task) => (<>
          <h2>{task.title}</h2>
          <p>{task.completed ? "well done" : "keep going"}</p>
      
      
      <button onClick={() => handleToggleTask(task.id)}>
        {task.completed ? "Mark as Pending" : "Mark as Completed"}
      </button>
      <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => handleToggleTask(task.id)}
      />
      </>
  )}
   /> 
));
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
      <ul>{taskList}</ul>
    </div>
  )
}

export default App;
