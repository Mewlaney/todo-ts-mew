
import { useEffect, useState } from "react"
import useTodos from "../features/todos/hook/useTodos";
const App = () => {

  const { todos, handleGetTodos , handleAddTodos , handleRemoveTodo , handleUpdateTodo} = useTodos();
  const [title , setTitle] = useState("")


  useEffect(()=>{
    handleGetTodos();
;
  }, [handleGetTodos])
  

  const submitAddForm = ()=>{

    handleAddTodos(title)
  }



  return (
    <div>


     Todos are : 
{
  todos.map((todo)=>(

    <div key={todo.id}>
  <li>
     {todo.title}  (is completed) :  {todo.done ? "true " : "false"} <button onClick={()=>{
      handleRemoveTodo(todo.id)
     }}>Delete</button>
     <input
      type="checkbox"
      defaultChecked = {todo.done}
      onChange={(e) =>{
          
           handleUpdateTodo({id : todo.id , done :  e.target.checked})
          

      }}
    />
     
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
