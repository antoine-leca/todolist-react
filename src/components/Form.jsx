import { useState } from "react";

function Form(props) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [tagsText, setTagsText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedAuthor = author.trim();

    if (!trimmedTitle || !trimmedAuthor) {
      return;
    }

    const tags = tagsText
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    props.addTask({
      title: trimmedTitle,
      author: trimmedAuthor,
      tags,
    });

    setTitle("");
    setAuthor("");
    setTagsText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="label-wrapper">
        <label htmlFor="new-todo-title" className="label__lg">
          Add a task
        </label>
      </h2>

      <div className="form-group">
        <label htmlFor="new-todo-title">Title</label>
        <input
          type="text"
          id="new-todo-title"
          className="input input__lg"
          autoComplete="off"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="new-todo-author">Author</label>
        <input
          type="text"
          id="new-todo-author"
          className="input input__lg"
          autoComplete="off"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="new-todo-tags">Tags (optionnel, separes par des virgules)</label>
        <input
          type="text"
          id="new-todo-tags"
          className="input input__lg"
          autoComplete="off"
          value={tagsText}
          onChange={(event) => setTagsText(event.target.value)}
          placeholder="work, urgent, perso"
        />
      </div>

      <button
        type="submit"
        className="btn btn__primary btn__lg"
        disabled={!title.trim() || !author.trim()}
      >
        Add
      </button>
    </form>
  );
}

export default Form;