// import styles from "./App.module.scss";
import { Route, Routes } from "react-router-dom";
import { MainPage } from "./components/MainPage/MainPage";
import { TodoPage } from "./components/TodoPage/TodoPage";
import { useState, useEffect } from "react";
import { Page404 } from "./Page404/Page404";

function App() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isSortEnabled, setIsSortEnabled] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:3002/todos")
      .then((response) => response.json())
      .then((responseTodo) => setTodos(responseTodo))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(searchQuery.toLowerCase());
    }, 400);

    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const addNewTodo = (todo) => {
    setIsLoading(true);
    fetch("http://localhost:3002/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json;charset=utf-8" },
      body: JSON.stringify({
        id: Date.now(),
        todoLabel: todo,
        editing: false,
        completed: false,
      }),
    })
      .then((response) => response.json())
      .then((responseTodo) => {
        setTodos((prevTodos) => [...prevTodos, responseTodo]);
      })
      .finally(() => setIsLoading(false));
  };

  const editTodo = (id, editingState) => {
    fetch(`http://localhost:3002/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json;charset=utf-8" },
      body: JSON.stringify({
        editing: editingState,
      }),
    })
      .then((response) => response.json())
      .then((responseTodo) =>
        setTodos((prevTodos) => {
          return prevTodos.map((todo) => {
            return todo.id === responseTodo.id
              ? { ...todo, editing: responseTodo.editing }
              : todo;
          });
        }),
      );
  };

  const changeTodoLabel = (id, todoLabelInput) => {
    fetch(`http://localhost:3002/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-type": "application/json;charset=utf-8" },
      body: JSON.stringify({
        todoLabel: todoLabelInput,
        editing: false,
      }),
    })
      .then((resp) => resp.json())
      .then((respTodo) => {
        setTodos((prevTodos) => {
          return prevTodos.map((todo) => {
            return todo.id === respTodo.id
              ? {
                  ...todo,
                  todoLabel: respTodo.todoLabel,
                  editing: respTodo.editing,
                }
              : todo;
          });
        });
      });
  };

  const deleteTodo = (id) => {
    return fetch(`http://localhost:3002/todos/${id}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then(() => {
        setTodos((prevTodos) => {
          return prevTodos.filter((todo) => {
            return String(todo.id) !== String(id);
          });
        });
      });
  };

  return (
    <>
      {/* <h1>Alena</h1> */}

      <Routes>
        <Route
          path="/result-react-routing-task1"
          element={
            <MainPage
              todos={todos}
              isLoading={isLoading}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              debouncedQuery={debouncedQuery}
              isSortEnabled={isSortEnabled}
              setIsSortEnabled={setIsSortEnabled}
              addNewTodo={addNewTodo}
              editTodo={editTodo}
              changeTodoLabel={changeTodoLabel}
              deleteTodo={deleteTodo}
            />
          }
        ></Route>
        <Route
          path="/result-react-routing-task1/task/:id"
          element={
            <TodoPage
              todos={todos}
              editTodo={editTodo}
              deleteTodo={deleteTodo}
              changeTodoLabel={changeTodoLabel}
            />
          }
        ></Route>
        <Route path="*" element={<Page404 />}></Route>
      </Routes>
    </>
  );
}

export default App;
