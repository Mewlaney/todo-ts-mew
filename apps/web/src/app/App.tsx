
import { useEffect, useState } from "react"
import useTodos from "../features/todos/hook/useTodos";
const App = () => {

  const { todos, handleGetTodos , handleAddTodos , handleRemoveTodo} = useTodos();
  const [title , setTitle] = useState("")


  useEffect(()=>{
    handleGetTodos();

  }, [handleGetTodos])
  

  const submitAddForm = ()=>{

    handleAddTodos(title)
  }



  return (
    <div>


     todos are : 
{
  todos.map((todo)=>(

    <div>
  <li>
     {todo.title}is completed :  {todo.done ? "true " : "false"} <button onClick={()=>{
      handleRemoveTodo(todo.id)
     }}>Delete</button>
     
    </li>

    </div>
    

  ))
}

<form onSubmit={submitAddForm} >
<input 
type="text"
value={title}
onChange={(e) => setTitle(e.target.value)}
/>
<button type="submit">
  add todo
</button>
</form>
    </div>
  )
}

export default App
