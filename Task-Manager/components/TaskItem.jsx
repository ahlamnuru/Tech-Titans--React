function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li>
      <h3>{task.title}</h3>
      <button onClick={() => onToggle(task.id, true)} disabled={task.completed}>
        Mark as Completed
      </button>
      <button
        onClick={() => onToggle(task.id, false)}
        disabled={!task.completed}
      >
        Mark as Pending
      </button>
      <p>{task.completed ? "Completed" : "Pending"}</p>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}
export default TaskItem;
