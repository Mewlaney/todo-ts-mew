
import { useCallback } from "react";
import { useAppDispatch , useAppSelector } from "../../../app/store"
import { fetchTodos, createTodos } from "../todo.slice";



const useTodos = ()=>{


    const dispatch = useAppDispatch()
    const { todos, loading, error } = useAppSelector((state) => state.todos);


     const handleGetTodos =useCallback(async()=>{
        await dispatch(fetchTodos())
     }, [dispatch]) 

     const handleAddTodos = useCallback(async(title : string)=>{
          await dispatch(createTodos(title))
     } , [dispatch])

  

     return { todos, loading, error, handleGetTodos, handleAddTodos };
}

export default useTodos