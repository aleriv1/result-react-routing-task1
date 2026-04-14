import { useParams, useNavigate } from "react-router-dom";
import styles from "./TodoPage.module.scss";
import { useState, useEffect } from "react";

export function TodoPage({ todos, editTodo, deleteTodo, changeTodoLabel }) {
  const { id } = useParams();
  const todo = todos.find((todo) => {
    return String(todo.id) === id;
  });

  const navigate = useNavigate();

  const { editing, todoLabel } = todo;

  const [todoLabelInput, setTodoLabelInput] = useState(todoLabel);

  useEffect(() => {
    setTodoLabelInput(todoLabel);
  }, [todoLabel]);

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

  const toggleEditing = () => {
    editTodo(id, !editing);
  };

  const onDeleteTodo = () => {
    deleteTodo(id);
    navigate("/result-react-routing-task1");
  };

  return (
    <>
      <h2>task</h2>

      {!editing ? (
        <div className={styles.todoLabel}>
          <p>{todoLabel}</p>
          <div className={styles.actions}>
            <button
              className={`${styles.icon} ${styles["icon-edit"]}`}
              onClick={toggleEditing}
              type="button"
            >
              Редактировать
            </button>
            <button
              className={styles.icon}
              // onClick={() => deleteTodo(id)}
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
              onClick={toggleEditing}
            >
              Отменить
            </button>
          </div>
        </form>
      )}
      <button onClick={() => navigate(-1)}>Назад</button>
    </>
  );
}
