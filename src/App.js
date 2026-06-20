import "./styles.css";
import { useState, useRef } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [checked, setChecked] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const inputRef = useRef(null);
  const [filter, setFilter] = useState("all");

  function handleAddTask() {
    if (task.trim() === "") return;
    if (editIndex === null) {
      setTodos([...todos, { text: task, completed: false }]);
    } else {
      const updatedTodos = todos.map((todo, index) => {
        if (index === editIndex) {
          return {
            ...todo,
            text: task,
          };
        }
        return todo;
      });
      setTodos(updatedTodos);
    }
    setTask("");
    setEditIndex(null);
  }
  function handleDelete(indexToDelete) {
    const filteredTodos = todos.filter((_, index) => index != indexToDelete);
    setTodos(filteredTodos);
  }
  function toggleTodo(indexToCheck) {
    const updatedTodos = todos.map((todo, index) => {
      if (index === indexToCheck) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }
      return todo;
    });
    setTodos(updatedTodos);
  }

  function handleEditTodo(todo, indexToEdit) {
    setEditIndex(indexToEdit);
    setTask(todo.text);
    inputRef.current.focus();
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "all") return true;
    if (filter === "pending") return todo.completed === false;
    if (filter === "completed") return todo.completed === true;
    return true;
  });

  return (
    <div className="App">
      <h1>To-do Pro</h1>
      <input
        ref={inputRef}
        type="text"
        placeholder="Type here"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleAddTask}>
        {editIndex === null ? "Add task" : "Update task"}
      </button>
      <select
        name="filter"
        id="filter"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>
      <div>
        <ul>
          {filteredTodos.map((todo, index) => (
            <li key={index}>
              <span className={todo.completed ? "line-through" : ""}>
                {todo.text}
              </span>
              <button onClick={() => handleDelete(index)}>Delete</button>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(index)}
              />
              <button onClick={() => handleEditTodo(todo, index)}>Edit</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
