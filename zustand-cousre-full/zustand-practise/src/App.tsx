import "./App.css";
import Icons from "./components/icons";
import ValueContainer from "./components/value-container";
import ButtonsContainer from "./components/buttons-container";
import { completedTodo, deleteTodo,  fetchTodos,  useIsLoading, useTodos } from "./store/use-todos-store";
import { useEffect } from "react";

function App() {
  const todos = useTodos()
  const isLoading = useIsLoading()

  useEffect(() => {
  fetchTodos();
}, []);

  return (
    <>
      <Icons />
      <ValueContainer />
      <ButtonsContainer/>

      <button onClick={fetchTodos}>Загручить todos</button>

      <div className="todos">
        <h1>Todo List</h1>
        {!isLoading ? (
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className={todo.completed ? "completed" : ""}>
                <span
                  className={`todo-text ${
                    todo.completed ? "completed-text" : ""
                  }`}
                >
                  {todo.todo}
                </span>
                <div className="actions">
                  <button onClick={() => completedTodo(todo.id)}>
                    {todo.completed ? "✅" : "☑️"}
                  </button>
                  <button onClick={() => deleteTodo(todo.id)}>❌</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          "Загрузка..."
        )}
      </div>
    </>
  );
}

export default App;