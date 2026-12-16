import { useEffect, useRef, useState } from "react";
import { initialTasks } from "./data";
import TaskList from "../components/TaskList";

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const inputRef = useRef(null);
  const nextId = useRef(Math.max(...initialTasks.map((task) => task.id)) + 1);

  useEffect(() => {
    inputRef.current.focus();
  }, []);
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  );
  const visibleTasks = filteredTasks.filter((task) => {
    return filter === "all"
      ? true
      : filter === "completed"
        ? task.completed
        : !task.completed;
  });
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

    setTasks((previousTasks) => [...previousTasks, newTaskObject]);

    setNewTask("");
    inputRef.current.focus();
  }

  function handleDeleteTask(id) {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));
  }

  function handleUpdateTaskStatus(id, isCompleted) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, completed: isCompleted } : task,
      ),
    );
  }
  function handleEditTask(id, newTitle) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task,
      ),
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
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search tasks ........."
      />
      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>
      <section>
        <TaskList
          tasks={visibleTasks}
          onToggle={handleUpdateTaskStatus}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
        />
        {visibleTasks.length === 0 && <p>No task Found.</p>}
      </section>
    </div>
  );
}

export default App;
