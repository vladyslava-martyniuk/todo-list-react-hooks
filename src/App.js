import "./App.css";
import { useState, useEffect } from "react";
import TodosEditor from './components/TodosEditor/TodosEditor';

import { TodosList } from "./components/TodosList/TodosList";
import { Filter } from "./components/Filter/Filter";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetch("https://6942f89469b12460f3136cf9.mockapi.io/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  const addTodo = ({ text }) => {
    const isExist = todos.some(
      (todo) => todo.text.toLowerCase() === text.toLowerCase()
    );

    if (isExist) {
      alert(`${text} is already in contacts.`);
      return;
    }

    setTodos((prev) => [
      ...prev,
      {
        id: `id-${Date.now()}`,
        text,
        completed: false,
      },
    ]);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(filter.toLowerCase())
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
