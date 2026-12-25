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

export {
    getTodos, 
    addTodos, 
    deleteTodo
}