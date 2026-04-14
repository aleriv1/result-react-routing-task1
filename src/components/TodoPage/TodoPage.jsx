import { useParams, useNavigate } from "react-router-dom";
import styles from "./TodoPage.module.scss";
import { useState, useEffect } from "react";

export function TodoPage({ todos, editTodo, deleteTodo, changeTodoLabel }) {
  const { id } = useParams();
  const todo = todos.find((todo) => {
    return String(todo.id) === id;
  });

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [todoLabelInput, setTodoLabelInput] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (todo) {
      setTodoLabelInput(todo.todoLabel);
      setEditing(todo.editing);
      setLoading(false);
    } else if (todos.length > 0) {
      navigate("/result-react-routing-task1");
    }
  }, [todo, todos.length]);
  const onSubmit = (e) => {
    e.preventDefault();
    const trimmedValue = todoLabelInput.trim();

    if (!trimmedValue) {
      return;
    }

    changeTodoLabel(id, trimmedValue);
  };

  const onTodoLabelChange = (e) => {
    setTodoLabelInput(e.target.value);
  };

  const onToggleEditing = () => {
    editTodo(id, !editing);
    setEditing(!editing);
  };

  const onDeleteTodo = () => {
    deleteTodo(id).then(() => {
      navigate("/result-react-routing-task1");
    });
  };
  if (loading) {
    return <div className={styles.loader}></div>;
  }

  if (!todo) {
    return <div className={styles.error}>Задача не найдена</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.header}>Задача</h2>

        {!editing ? (
          <div className={styles.todoLabel}>
            <p className={styles.todoText}>{todoLabelInput}</p>
            <div className={styles.actions}>
              <button
                className={`${styles.icon} ${styles["icon-edit"]}`}
                onClick={onToggleEditing}
                type="button"
              >
                Редактировать
              </button>
              <button
                className={`${styles.icon} ${styles.delete}`}
                onClick={onDeleteTodo}
                type="button"
              >
                Удалить
              </button>
            </div>
          </div>
        ) : (
          <form className={styles.todoEdit} onSubmit={onSubmit}>
            <input
              type="text"
              value={todoLabelInput}
              onChange={onTodoLabelChange}
              className={styles.editInput}
              autoFocus
            />
            <div className={styles.editActions}>
              <button className={styles.save} type="submit">
                Сохранить
              </button>
              <button
                className={styles.cancel}
                type="button"
                onClick={onToggleEditing}
              >
                Отменить
              </button>
            </div>
          </form>
        )}
      </div>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        Назад
      </button>
    </div>
  );
}
