
import { useCallback } from "react";
import { useAppDispatch , useAppSelector } from "../../../app/store"
import { fetchTodos } from "../todo.slice";


const useTodos = ()=>{


    const dispatch = useAppDispatch()
    const { todos, loading, error } = useAppSelector((state) => state.todos);


     const handleGetTodos =useCallback(async()=>{
        await dispatch(fetchTodos())
     }, [dispatch]) 

  

     return { todos, loading, error, handleGetTodos };
}

export default useTodos