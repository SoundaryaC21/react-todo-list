import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [todoList, setTodoList] = useState([]);

  const handleAddItem = () => {
    if (input.trim() === "") return;
    const item = {
      id: todoList.length + 1,
      text: input,
      completed: false,
    };
    setTodoList((prev) => [...prev, item]);
    setInput("");
  };
  const handleDeleteItem = (id) => {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleCheckBox = (id) => {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="App">
      <h1>Todo list</h1>
      <input
        type="text"
        placeholder="enter todo .."
        className="input-text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button className="add" onClick={handleAddItem}>
        Add
      </button>
      <div className="container">
        {todoList.map((todo) => (
          <div key={todo.id} className="todo-list">
            <div className="todo-info">
              <input
                type="checkBox"
                className="check-box"
                checked={todo.completed}
                onChange={() => handleCheckBox(todo.id)}
              />
              <span
                className={"todo-text " + (todo.completed ? "completed" : "")}
              >
                {todo.text}
              </span>
            </div>
            <button
              className="delete-btn"
              onClick={() => handleDeleteItem(todo.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
