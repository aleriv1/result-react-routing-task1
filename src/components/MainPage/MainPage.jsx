import { TodoList } from "../TodoList/TodoList";
import styles from "./MainPage.module.scss";
import { NewTodoForm } from "../NewTodoForm/NewTodoForm";
import { TodoSearch } from "../TodoSearch/TodoSearch";
import { TodoSortToggle } from "../TodoSortToggle/TodoSortToggle";
export function MainPage({
  todos,
  isLoading,
  searchQuery,
  setSearchQuery,
  debouncedQuery,
  isSortEnabled,
  setIsSortEnabled,
  addNewTodo,
  editTodo,
  changeTodoLabel,
  deleteTodo,
}) {
  return (
    <>
      <title>todoS json-server with Routing</title>
      <div className={styles.app}>
        <div className={styles.card}>
          <h1 className={styles.header}>todoS json-server with Routing</h1>
          <NewTodoForm addNewTodo={addNewTodo} />
          {isLoading ? (
            <div
              className={styles.loader}
              aria-label="Загрузка"
              role="status"
            ></div>
          ) : (
            <>
              <TodoList
                todos={todos}
                editTodo={editTodo}
                deleteTodo={deleteTodo}
                changeTodoLabel={changeTodoLabel}
                searchQuery={debouncedQuery}
                isSortEnabled={isSortEnabled}
              />
              <div className={styles.controlsRow}>
                <TodoSearch
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
                <TodoSortToggle
                  isSortEnabled={isSortEnabled}
                  onToggle={() => setIsSortEnabled((prev) => !prev)}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
