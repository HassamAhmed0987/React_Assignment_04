import React from 'react'
import { useState } from 'react'
import "./App.css"




function App() {

  const [todos, setTodos] = useState([])
  const [todosInput, settodosInput] = useState("")
  const [editId, seteditId] = useState(null)
  const [btn, setBtn] = useState("ADD")



  function addTodo() {
    if(!todosInput) return alert("Please enter a todo!")
    
    
    let newTodo = {
      id: Date.now(),
      text: todosInput,
      is_completed: false
    }


    if(editId){
      setTodos(todos.map(todo => (todo.id === editId) ? {...todo, text: todosInput} : todo))
      setBtn("Add")
    } else{
      setTodos(todo => [...todos, newTodo])
    }


    settodosInput("")



    console.log(todos);  
  }


  function updateTodo(e, id) {
    setTodos(todos.map((todo) => (todo.id === id) ? {...todo, is_completed: (!todo.is_completed)} : todo))

    console.log(todos);
    
  }


  function delTodo(e, id) {
    setTodos(todos.filter(todo => todo.id !== id))
    // console.log(todos); 
  }

  function editTodo(id) {
    setBtn("UPDATE")
    const editingTodo = todos.find(todo => todo.id === id)
    settodosInput(editingTodo.text)
    seteditId(id)
  }


  return (
    <div className='container'>
      <h1>Todo List</h1>
      <input className='user-input' type="text" name="todo" value={todosInput} onKeyDown={(e) => {e.key === "Enter" ? addTodo(): ""}} onChange={(e) => settodosInput(e.target.value)} />
      <button className='btn' onClick={addTodo}>{btn}</button>
      <ul>
        {todos.map(todo => {
          return(
            <li className='list' key={todo.id}><span onClick={(e) => updateTodo(e, todo.id)} style={{textDecoration: todo.is_completed ? "line-through": ""}}>{todo.text}</span> <button className='btn' onClick={() => editTodo(todo.id)}>EDT</button> <button className='btn' onClick={(e) => delTodo(e, todo.id)}>DEL</button></li>
          )
        })}
      </ul>
    </div>
  )
}
export default App






































