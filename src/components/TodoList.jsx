import { useState } from "react";

const initialTodos = [
  { id: 1, text: "Понять как работает .мар()" },
  { id: 2, text: "Понять как работает key=" },
  { id: 3, text: "Понять как работает .filter" },
];
export default function TodoList() {
  const [todos, setTodos] = useState(initialTodos);

  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  return (
    <>
      <h2>Количество задач {todos.length}</h2>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.text}</span>
            <button onClick={() => handleDelete(todo.id)}>Удалить</button>
          </li>
        ))}
      </ul>
      {!todos.length && <p>Список пуст -увыы</p>}
      {todos.length == 0 ? <p>Список пуст -увыы</p> : <></>}
    </>
  );
}
