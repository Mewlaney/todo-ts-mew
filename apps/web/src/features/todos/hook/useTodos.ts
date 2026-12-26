
import { useCallback } from "react";
import { useAppDispatch , useAppSelector } from "../../../app/store"
import { fetchTodos, createTodos , removeTodo, changeTodo} from "../todo.slice";



const useTodos = ()=>{


    const dispatch = useAppDispatch()
    const { todos, loading, error } = useAppSelector((state) => state.todos);


     const handleGetTodos =useCallback(async()=>{
        await dispatch(fetchTodos())
     }, [dispatch]) 

     const handleAddTodos = useCallback(async(title : string)=>{
          await dispatch(createTodos(title))
     } , [dispatch])

     const handleRemoveTodo = useCallback(async(id : string)=>{
        await dispatch(removeTodo(id))
   }, [dispatch])

   const handleUpdateTodo = useCallback(async({id, done}:{id:string , done : boolean})=>{
     await dispatch(changeTodo({id , done}))
   }, [dispatch])
  

     return { todos, loading, error, handleGetTodos, handleAddTodos, handleRemoveTodo  , handleUpdateTodo};
}

export default useTodos