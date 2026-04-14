import styles from "./TodoPage.module.scss";

export function TodoPage() {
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
              onClick={() => deleteTodo(id)}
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
    </>
  );
}
