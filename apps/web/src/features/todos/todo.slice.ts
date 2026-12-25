import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Todo } from "./types";
import { getTodos } from "./service/todo.api";


export const fetchTodos = createAsyncThunk("todos/fetch" , getTodos)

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
        }
})

export default todoSlice.reducer