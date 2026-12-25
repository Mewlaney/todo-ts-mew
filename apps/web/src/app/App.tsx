
import { useEffect, useState } from "react"
import { getTodos } from "../features/todos/service/todo.api"
import type{ Todo } from "../features/todos/types";
const App = () => {

  const [todos , setTodos] = useState<Todo[]>([]);

  useEffect(()=>{
    const loadtodos =   async()=>{
          const data = await getTodos()
         setTodos(data)
         console.log(data)
      }

      loadtodos()

  }, [])
  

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
