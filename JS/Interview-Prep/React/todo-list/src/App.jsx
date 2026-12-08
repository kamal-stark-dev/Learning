import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [todoList, setTodoList] = useState([]);

  function addTask() {
    if (input.trim() === "") return;

    setTodoList((curr) => [
      ...curr,
      {
        id: crypto.randomUUID(),
        task: input.trim(),
        completed: false,
      },
    ]);

    setInput("");
  }

  function toggleTask(id) {
    setTodoList((curr) =>
      curr.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function removeTask(id) {
    setTodoList((curr) => curr.filter((todo) => todo.id !== id));
  }

  return (
    <>
      <input
        type="text"
        placeholder="Add todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {todoList.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTask={toggleTask}
            removeTask={removeTask}
          />
        ))}
      </ul>
    </>
  );
}

function TodoItem({ todo, toggleTask, removeTask }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTask(todo.id)}
      />

      <span className={todo.completed ? "completed" : ""}>{todo.task}</span>

      <button onClick={() => removeTask(todo.id)}>Remove</button>
    </li>
  );
}

export default App;
