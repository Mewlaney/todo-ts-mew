import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Todo } from "./types";
import { getTodos , addTodos,deleteTodo } from "./service/todo.api";


export const fetchTodos = createAsyncThunk("todos/fetch" , getTodos)
export const createTodos = createAsyncThunk("todo/create" , addTodos)
export const removeTodo = createAsyncThunk("todo/remove", async(id:string)=>{
    // the id you pass in
    console.log("inside remove todo")
    await deleteTodo(id);    // 1. delete it in the database
    return id;               // 2. hand the id to the slice so that we can remove it from our redux state
  })

type initialState = {
    todos : Todo[],
    loading : boolean,
    error : null | string

}

const initialState : initialState = {
  todos : [],
  loading : false,
  error : null
}



const todoSlice = createSlice({
    name : "todos", 
    initialState, 
    reducers : {}, 
        extraReducers : (builder)=>{
            builder
            .addCase(fetchTodos.pending , (state)=>{
                state.loading =  true, 
                state.error = null
            })
            .addCase(fetchTodos.fulfilled  , (state , action)=>{
                state.loading = false 
                state.todos = action.payload

            })
            .addCase(fetchTodos.rejected , (state)=>{
                state.loading = false;
                state.error = "Could not load todos";
            })

            .addCase(createTodos.pending , (state)=>{
                state.loading = true,
                 state.error = null
            })
            .addCase(createTodos.fulfilled , (state , action)=>{
                state.todos = [...state.todos, action.payload]
                state.loading = false
            })
            .addCase(createTodos.rejected, (state)=>{
                state.loading = false
                state.error = "cannot add todo "
            })
            .addCase(removeTodo.pending , (state)=>{
              
                 state.error = null
            })
            .addCase(removeTodo.fulfilled , (state, action)=>{
                state.todos = state.todos.filter((todo)=> action.payload !== todo.id)
            })
            .addCase(removeTodo.rejected, (state)=>{
                state.error = "cannot remove todo "
            })
            
            
        
            
        }
})

export default todoSlice.reducer

