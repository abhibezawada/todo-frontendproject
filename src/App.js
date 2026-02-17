import { useEffect, useState } from "react";
import { getTodos, createTodo, updateTodo, deleteTodo }
from "./services/todoService";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = () => {
    getTodos().then(res => setTodos(res.data));
  };

  const handleAdd = () => {
    if (!title) return;
    createTodo({ title, completed: false }).then(() => {
      setTitle("");
      loadTodos();
    });
  };

  const toggleComplete = (todo) => {
    updateTodo(todo.id, { ...todo, completed: !todo.completed })
      .then(loadTodos);
  };

  const handleDelete = (id) => {
    deleteTodo(id).then(loadTodos);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo App</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New todo"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              onClick={() => toggleComplete(todo)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer"
              }}
            >
              {todo.title}
            </span>
            <button onClick={() => handleDelete(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
