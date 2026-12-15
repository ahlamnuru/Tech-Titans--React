function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li>
      <h3>{task.title}</h3>
      <button onClick={() => onToggle(task.id)}>
        {task.completed ? "Mark as Pending" : "Mark as Completed"}
      </button>
      <p>{task.completed ? "Completed" : "Pending"}</p>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}
export default TaskItem;