import { useState } from "react";

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingTitle, setEditingTitle] = useState(task.title);
  return (
    <li>
      {isEditing ? (
        <input
          value={editingTitle}
          onChange={(e) => setEditingTitle(e.target.value)}
        />
      ) : (
        <h3>{task.title}</h3>
      )}
      {isEditing && (
        <>
          <button
            onClick={() => {
              const trimmedTask = editingTitle.trim();
              if (trimmedTask === "") {
                alert("Task title cannot be empty.");
                return;
              }
              onEdit(task.id, trimmedTask);
              setIsEditing(false);
            }}
          >
            Save
          </button>
          <button
            onClick={() => {
              setEditingTitle(task.title);
              setIsEditing(false);
            }}
          >
            Cancel
          </button>
        </>
      )}
      <p>{task.completed ? "Completed" : "Pending"}</p>
      <button onClick={() => onToggle(task.id, true)} disabled={task.completed}>
        Mark as Completed✅
      </button>
      <button
        onClick={() => onToggle(task.id, false)}
        disabled={!task.completed}
      >
        Mark as Pending
      </button>
      <button onClick={() => {
        setEditingTitle(task.title);
        setIsEditing(true)
      }}>Edit📝</button>
      <button onClick={() => onDelete(task.id)}>Delete🗑</button>
    </li>
  );
}
export default TaskItem;
