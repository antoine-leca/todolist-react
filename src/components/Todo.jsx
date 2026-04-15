import { useEffect, useRef, useState } from "react";

function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

function Todo(props) {
  const [isEditing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(props.title);

  const editFieldRef = useRef(null);
  const editButtonRef = useRef(null);

  const wasEditing = usePrevious(isEditing);

  function handleChange(event) {
    setNewTitle(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedTitle = newTitle.trim();
    if (!trimmedTitle) {
      return;
    }
    props.editTask(props.id, trimmedTitle);
    setEditing(false);
  }

  const editingTemplate = (
    <form className="stack-small" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="todo-label" htmlFor={props.id}>
          New title for {props.title}
        </label>
        <input
          id={props.id}
          className="todo-text"
          type="text"
          value={newTitle}
          onChange={handleChange}
          ref={editFieldRef}
        />
      </div>
      <div className="btn-group">
        <button
          type="button"
          className="btn todo-cancel"
          onClick={() => {
            setNewTitle(props.title);
            setEditing(false);
          }}
        >
          Cancel
          <span className="visually-hidden">renaming {props.title}</span>
        </button>
        <button type="submit" className="btn btn__primary todo-edit" disabled={!newTitle.trim()}>
          Save
          <span className="visually-hidden">new title for {props.title}</span>
        </button>
      </div>
    </form>
  );

  const viewTemplate = (
    <div className="stack-small">
      <div className="c-cb">
        <input
          id={props.id}
          type="checkbox"
          checked={props.completed}
          onChange={() => props.toggleTaskCompleted(props.id)}
        />
        <label
          className="todo-label"
          htmlFor={props.id}
          style={{ textDecoration: props.completed ? "line-through" : "none" }}
        >
          {props.title}
        </label>
      </div>

      <p>
        <strong>Author:</strong> {props.author}
      </p>

      <p>
        <strong>Tags:</strong>{" "}
        {props.tags && props.tags.length > 0 ? props.tags.join(", ") : "No tags"}
      </p>

      <div className="btn-group">
        <button
          type="button"
          className="btn"
          onClick={() => {
            setNewTitle(props.title);
            setEditing(true);
          }}
          ref={editButtonRef}
        >
          Edit <span className="visually-hidden">{props.title}</span>
        </button>
        <button
          type="button"
          className="btn btn__danger"
          onClick={() => props.deleteTask(props.id)}
        >
          Delete <span className="visually-hidden">{props.title}</span>
        </button>
      </div>
    </div>
  );

  useEffect(() => {
    if (!wasEditing && isEditing) {
      editFieldRef.current.focus();
    } else if (wasEditing && !isEditing) {
      editButtonRef.current.focus();
    }
  }, [wasEditing, isEditing]);

  return <li className="todo">{isEditing ? editingTemplate : viewTemplate}</li>;
}

export default Todo;