import { api } from "../../../lib/api";
import type { Todo } from "../types";

const getTodos = async(): Promise<Todo[]>=>{

    const res = await api.get<{ todos: Todo[] }>("/todos")
    return res.data.todos

}


const addTodos = async(title : string):Promise<Todo>=>{
    const response = await api.post<{todo:Todo}>("/todos",{title} )
    return response.data.todo;
}

const deleteTodo = async(id:string):Promise<void>=>{


await api.delete(`/todos/${id}`)

}

const updateTodo = async({id,done }:{id : string , done:boolean})=>{

    const response = await api.patch<{ todo: Todo }>(`/todos/${id}`, {done})
    return response.data.todo

}

export {
    getTodos, 
    addTodos, 
    deleteTodo, 
    updateTodo
}