
import { useEffect, useState } from "react"
import { getTodos } from "../features/todos/service/todo.api"
import type{ Todo } from "../features/todos/types";
import useTodos from "../features/todos/hook/useTodos";
const App = () => {

  const { todos, loading, error, handleGetTodos } = useTodos();


  useEffect(()=>{
    handleGetTodos();

  }, [handleGetTodos])
  

  return (
    <div>
     todos are : 
{
  todos.map((todo)=>(

    <div>
  <li>
     {todo.title}is completed :  {todo.done ? "true " : "false"}
    </li>

    </div>
    

  ))
}

    </div>
  )
}

export default App
