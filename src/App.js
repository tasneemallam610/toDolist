import "./App.css";
import { useRef, useState , useEffect } from "react";
function App() {
  
  const [todos, settodos] = useState(() => {
  const savedTodos = localStorage.getItem("todos");
  return savedTodos ? JSON.parse(savedTodos) : [];
});

useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);
  const inputref = useRef();

  const handleAddtodo = () => {
    const text = inputref.current.value;
    const newItem = { completed: false, text };

    settodos([...todos, newItem]);
    inputref.current.value = " ";
  };

  const handleItemDone = (index) => {
    const newtodos = [...todos];
    newtodos[index].completed = !newtodos[index].completed;
    settodos(newtodos);
  };

  const handleDeleteItem = (index) => {
    const newtodos = [...todos];
    newtodos.splice(index, 1);
    settodos(newtodos);
  };

  
  return (
    <div className="App">
      <h2>TO DO LIST</h2>

      <div className="container">
        <ul>
          {todos.map(({ text, completed }, index) => {
            return(
            <div   className="item">
              <li
                className={completed ? "done" : " "}
                key={index}
                onClick={() => handleItemDone(index)}
              >
                {text}
              </li>
              <span onClick={ ()=>handleDeleteItem(index)}>X</span>
            </div>)
          })}
        </ul>
        <input ref={inputref} placeholder="Enter item..." />
        <button onClick={handleAddtodo}>Add</button>
      </div>
    </div>
  );
}

export default App;
