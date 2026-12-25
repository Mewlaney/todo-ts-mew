
import { useEffect } from "react"
import useTodos from "../features/todos/hook/useTodos";
const App = () => {

  const { todos, handleGetTodos } = useTodos();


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
