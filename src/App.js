import { useState, useEffect } from "react";
import TodosEditor from './components/TodosEditor/TodosEditor';
import { TodosList } from "./components/TodosList/TodosList";
import { Filter } from "./components/Filter/Filter";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("");

  // useEffect для першого завантаження
  useEffect(() => {
    fetch("https://6942f89469b12460f3136cf9.mockapi.io/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.error(err));
  }, []); // виконається тільки один раз

  const addTodo = ({ text }) => {
    const isExist = todos.some(
      (todo) => todo.text.toLowerCase() === text.toLowerCase()
    );

    if (isExist) {
      alert(`${text} is already in contacts.`);
      return;
    }

    const newTodo = { text, completed: false };

    fetch("https://6942f89469b12460f3136cf9.mockapi.io/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo),
    })
      .then((res) => res.json())
      .then((data) => setTodos((prev) => [...prev, data]))
      .catch((err) => console.error(err));
  };

  const deleteTodo = (id) => {
    fetch(`https://6942f89469b12460f3136cf9.mockapi.io/todos/${id}`, {
      method: "DELETE",
    })
      .then(() => setTodos((prev) => prev.filter((todo) => todo.id !== id)))
      .catch((err) => console.error(err));
  };

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(filter.toLowerCase().trim())
  );

  return (
    <div className="App">
      <h1 className="title">Todo application</h1>
      <TodosEditor onSubmit={addTodo} />
      <Filter value={filter} onChange={(e) => setFilter(e.target.value)} />
      <TodosList todos={filteredTodos} onDelete={deleteTodo} />
    </div>
  );
}

export default App;
