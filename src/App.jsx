import { use, useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState("");
  const [todo, setTodo] = useState([]);
  const [edit, setEdit] = useState(null);

  function onInputChange(e) {
    setInput(e.target.value);
    // console.log(input);
  }

  function addOrUpdateTodo() {
    if (!input) return alert("Please Write Todo");

    if (edit !== null) {
      todo[edit] = input;
      setTodo(todo)
      setEdit(null)
    }
    else {
      var copyTodoList = [...todo];
      copyTodoList.push(input);
      console.log(copyTodoList);
      setTodo(copyTodoList);
    }
    setInput('')
  }

  function deleteBtn(index) {
    console.log(index);
    let copyTodoList = [...todo]
    copyTodoList.splice(index, 1);
    setTodo(copyTodoList);
  }

  function editBtn(index) {
    setEdit(index)
    setInput(todo[index])

  }

  function deleteAll(){
    if(todo.length < 1) return alert("No Todo Added");
    setTodo([]);
  }
  return (
    <>
      <h1>Todo App</h1>
      <div className="input-group">
      <input value={input} onChange={(e) => onInputChange(e)} type="text" placeholder='Write here todo' />
      <button onClick={addOrUpdateTodo}>{(edit === null) ? "Add Todo" : "Update"}</button>
      <button onClick={deleteAll}>Delete All</button>
      </div>
      {
        todo.map((val, index) => {
          return (
            <div key={index} className="todo-item">
              <li>{val}</li>
              <button onClick={() => deleteBtn(index)}>Delete</button>
              <button onClick={() => editBtn(index)}>Edit</button>
            </div>
          )
        })
      }
    </>
  )
}

export default App
