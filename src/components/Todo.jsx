import { useRef, useState } from "react";

const todoList = [
  { id: 1, title: "Buy groceries", completed: false },
  { id: 2, title: "Read a book", completed: false },
  { id: 3, title: "Walk the dog", completed: false },
];

const Todo = () => {
  const [todos, setTodos] = useState(todoList);
  const [inputText, setInputText] = useState("");
  const [editId, setEditId] = useState("");

  const focusRef = useRef(null);

  function deleteTodo(id) {
    const updatedTodo = todos.filter((t) => t.id !== id);

    setTodos(updatedTodo);
  }

  function completeTodo(id) {
    const updatedTodo = todos.map((t) => {
      if (t.id === id) {
        return {
          ...t,
          completed: !t.completed,
        };
      }

      return { ...t };
    });

    setTodos(updatedTodo);
  }

  function editTodo(todo) {
    // const updatedTodo =
    setEditId(todo.id);
    setInputText(todo.title);
    focusRef.current.focus();
  }

  function onSubmit() {
    if (!inputText.trim()) return;

    if (editId) {
      // edit

      const updatedTodo = todos.map((t) => {
        if (t.id === editId) {
          return {
            ...t,
            title: inputText,
          };
        }

        return { ...t };
      });

      setTodos(updatedTodo);
      setInputText("");
      setEditId("");
    } else {
      // add

      const newTodo = [
        ...todos,
        {
          completed: false,
          id: Math.floor(Math.random() * 100),
          title: inputText,
        },
      ];

      setTodos(newTodo);

      setInputText("");
    }
  }

  return (
    <div className="flex flex-col gap-3 mt-5">
      <div className="flex justify-center items-center gap-2">
        <input
          type="text"
          className="border"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          ref={focusRef}
        />
        <button onClick={onSubmit}>{editId ? "Update" : "Save"}</button>
      </div>

      <div className="mt-2">
        {todos.map((item) => (
          <div key={item.id} className="flex justify-between items-center pb-1">
            <p className={`${item.completed ? "line-through" : ""}`}>
              {item.title}
            </p>
            <div className="flex items-center gap-2">
              <button
                className="bg-gray-100 p-1"
                onClick={() => editTodo(item)}
              >
                edit
              </button>
              <button
                className="bg-gray-100 p-1"
                onClick={() => deleteTodo(item.id)}
              >
                delete
              </button>
              <button
                className="bg-gray-100 p-1"
                onClick={() => completeTodo(item.id)}
              >
                {item.completed ? "undone" : "done"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Todo;
